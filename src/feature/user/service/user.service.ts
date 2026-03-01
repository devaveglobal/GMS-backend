import { BcryptHelper } from '@core/helper/bcrypt.helper';
import { TemplateService } from '@core/mail/template.service';
import { MailQueueService } from '@core/queue/mail-queue.service';
import { PaginatedData } from '@core/types';
import { UserStatus } from '@core/types/user.enum';
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { RoleService } from '../../role/service/role.service';
import { AssignRoleDto } from '../dto/assign-role.dto';
import { CreateUserDto } from '../dto/create-user.dto';
import { GetUsersDto } from '../dto/get-users.dto';
import { UserEntity } from '../entity/user.entity';
import { UserRepository } from '../repository/user.repository';

@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly roleService: RoleService,
    private readonly bcryptHelper: BcryptHelper,
    private readonly mailQueueService: MailQueueService,
    private readonly templateService: TemplateService,
  ) {}

  async create(dto: CreateUserDto): Promise<UserEntity> {
    const existingUser = await this.userRepository.findByEmail(dto.email);
    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const role = await this.roleService.findOne(dto.role_id);

    const hashedPassword = await this.bcryptHelper.hash(dto.password);
    const user = this.userRepository.create({
      ...dto,
      role_id: role._id,
      password: hashedPassword,
      status: UserStatus.PENDING,
      must_change_password: true,
      is_admin: false,
    });
    const savedUser = await this.userRepository.save(user);

    const html = this.templateService.inviteEmail(
      dto.name,
      dto.email,
      dto.password,
    );
    await this.mailQueueService.sendMail(
      dto.email,
      'Welcome to SMS - Your Account Details',
      html,
    );

    return savedUser;
  }

  async findAll(dto: GetUsersDto): Promise<PaginatedData<UserEntity>> {
    return this.userRepository.findUsers(dto);
  }

  async findOne(id: string): Promise<UserEntity> {
    return this.userRepository.findOneOrFail(id);
  }

  async update(id: string, data: Partial<UserEntity>): Promise<UserEntity> {
    await this.userRepository.update(id, data);
    return this.findOne(id);
  }

  async delete(id: string): Promise<void> {
    await this.userRepository.delete(id);
  }

  async assignRole(assignRole: AssignRoleDto): Promise<UserEntity> {
    const role = await this.roleService.findOne(assignRole.role_id);
    if (!role) throw new NotFoundException('Role not found');

    const user = await this.userRepository.findOneOrFail(assignRole.user_id);
    user.role_id = role._id;
    return this.userRepository.save(user);
  }
}
