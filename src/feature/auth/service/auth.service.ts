import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { BcryptHelper } from '@core/helper/bcrypt.helper';
import { UserRepository } from '../../user/repository/user.repository';
import { LoginDto } from '../dto/login.dto';
import { RegisterDto } from '../dto/register.dto';
import { ChangePasswordDto } from '../dto/change-password.dto';
import { UserEntity } from '../../user/entity/user.entity';
import { UserStatus } from '@core/types/user.enum';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly jwtService: JwtService,
    private readonly bcryptHelper: BcryptHelper,
  ) {}

  async register(
    dto: RegisterDto,
  ): Promise<{ user: Omit<UserEntity, 'password'> }> {
    const existingUser = await this.userRepository.findByEmail(dto.email);
    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await this.bcryptHelper.hash(dto.password);
    const user = this.userRepository.create({
      ...dto,
      password: hashedPassword,
    });
    const savedUser = await this.userRepository.save(user);

    const { password, ...userWithoutPassword } = savedUser;
    return { user: userWithoutPassword };
  }

  async login(dto: LoginDto): Promise<{
    user: Omit<UserEntity, 'password'>;
    token: string;
    must_change_password?: boolean;
  }> {
    const user = await this.userRepository.findByEmail(dto.email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (user.status === UserStatus.SUSPENDED) {
      throw new ForbiddenException('Account is suspended');
    }

    if (user.status !== UserStatus.ACTIVE) {
      throw new ForbiddenException('Account is not active');
    }

    const isPasswordValid = await this.bcryptHelper.compare(
      dto.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    user.last_login_at = new Date();
    await this.userRepository.save(user);

    const token = this.jwtService.sign({
      sub: user._id.toString(),
      email: user.email,
      name: user.name,
      is_admin: user.is_admin,
      status: user.status,
    });

    const { password, ...userWithoutPassword } = user;

    const response: {
      user: Omit<UserEntity, 'password'>;
      token: string;
      must_change_password?: boolean;
    } = {
      user: userWithoutPassword as UserEntity,
      token,
    };

    if (user.must_change_password) {
      response.must_change_password = true;
    }

    return response;
  }

  async changePassword(
    userId: string,
    dto: ChangePasswordDto,
  ): Promise<{ message: string }> {
    const user = await this.userRepository.findOneOrFail(userId);

    const isOldPasswordValid = await this.bcryptHelper.compare(
      dto.old_password,
      user.password,
    );
    if (!isOldPasswordValid) {
      throw new BadRequestException('Old password is incorrect');
    }

    if (dto.old_password === dto.new_password) {
      throw new BadRequestException(
        'New password must be different from old password',
      );
    }

    const hashedPassword = await this.bcryptHelper.hash(dto.new_password);

    user.password = hashedPassword;
    
    if (user.must_change_password) {
      user.must_change_password = false;
      user.status = UserStatus.ACTIVE;
    }

    await this.userRepository.save(user);

    return { message: 'Password changed successfully' };
  }
}
