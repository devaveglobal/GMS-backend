import {
  Injectable,
  ConflictException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { RoleRepository } from '../repository/role.repository';
import { CreateRoleDto } from '../dto/create-role.dto';
import { UpdateRoleDto } from '../dto/update-role.dto';
import { RoleEntity } from '../entity/role.entity';
import { PermissionService } from '../../permission/service/permission.service';
import { PaginationDto } from '@core/dto/pagination.dto';
import { PaginatedData } from '@core/types';
import { ObjectId } from 'mongodb';

@Injectable()
export class RoleService {
  constructor(
    private readonly roleRepository: RoleRepository,
    private readonly permissionService: PermissionService,
  ) {}

  async create(dto: CreateRoleDto): Promise<RoleEntity> {
    const existingRole = await this.roleRepository.findOneBy({
      name: dto.name,
    });
    if (existingRole) {
      throw new ConflictException('Role name already exists');
    }

    await this.permissionService.validatePermissions(dto.permissions);

    const role = this.roleRepository.create({
      ...dto,
      version: 1,
    });
    return this.roleRepository.save(role);
  }

  async findAll(pagination: PaginationDto): Promise<PaginatedData<RoleEntity>> {
    return this.roleRepository.findPaginated(pagination.page, pagination.limit);
  }

  async findOne(id: ObjectId): Promise<RoleEntity> {
    const role = await this.roleRepository.findOneBy({ _id: new ObjectId(id) });
    if (!role) {
      throw new NotFoundException('Role not found');
    }
    return role;
  }

  async update(dto: UpdateRoleDto): Promise<RoleEntity> {
    const role = await this.roleRepository.findOneBy({
      _id: new ObjectId(dto.id),
    });
    if (!role) {
      throw new NotFoundException('Role not found');
    }

    if (role.is_system_core) {
      throw new BadRequestException('Cannot update system core role');
    }

    if (dto.name && dto.name !== role.name) {
      const existingRole = await this.roleRepository.findOneBy({
        name: dto.name,
      });
      if (existingRole) {
        throw new ConflictException('Role name already exists');
      }
    }

    if (dto.permissions) {
      await this.permissionService.validatePermissions(dto.permissions);
    }

    Object.assign(role, dto);
    role.version += 1;

    return this.roleRepository.save(role);
  }

  async delete(id: ObjectId): Promise<void> {
    const role = await this.roleRepository.findOneBy({ _id: id });
    if (!role) {
      throw new NotFoundException('Role not found');
    }

    if (role.is_system_core) {
      throw new BadRequestException('Cannot delete system core role');
    }

    await this.roleRepository.delete(id.toString());
  }
}
