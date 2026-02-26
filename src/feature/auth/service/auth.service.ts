import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { BcryptHelper } from '@core/helper/bcrypt.helper';
import { UserRepository } from '../../user/repository/user.repository';
import { LoginDto } from '../dto/login.dto';
import { RegisterDto } from '../dto/register.dto';
import { UserEntity } from '../../user/entity/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly jwtService: JwtService,
    private readonly bcryptHelper: BcryptHelper,
  ) {}

  async register(dto: RegisterDto): Promise<{ user: Omit<UserEntity, 'password'> }> {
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

  async login(
    dto: LoginDto,
  ): Promise<{ user: Omit<UserEntity, 'password'>; token: string }> {
    const user = await this.userRepository.findByEmail(dto.email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await this.bcryptHelper.compare(
      dto.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = this.jwtService.sign({
      sub: user._id.toString(),
      email: user.email,
      name: user.name,
      is_admin: user.is_admin,
    });

    const { password, ...userWithoutPassword } = user;
    return { user: userWithoutPassword as UserEntity, token };
  }
}
