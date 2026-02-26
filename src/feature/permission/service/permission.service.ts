import { Injectable } from '@nestjs/common';
import { PermissionRepository } from '../repository/permission.repository';
import { PermissionEntity } from '../entity/permission.entity';

@Injectable()
export class PermissionService {
  constructor(private readonly permissionRepository: PermissionRepository) {}

  async findAll(): Promise<PermissionEntity[]> {
    return this.permissionRepository.find();
  }
}
