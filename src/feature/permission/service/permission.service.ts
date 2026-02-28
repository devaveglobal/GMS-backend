import { Injectable, BadRequestException } from '@nestjs/common';
import { PermissionRepository } from '../repository/permission.repository';
import { PermissionEntity } from '../entity/permission.entity';

@Injectable()
export class PermissionService {
  constructor(private readonly permissionRepository: PermissionRepository) {}

  async findAll(): Promise<PermissionEntity[]> {
    return this.permissionRepository.find();
  }

  async validatePermissions(permissionKeys: string[]): Promise<void> {
    const allPermissions = await this.permissionRepository.find();
    const validPermissionKeys = allPermissions.map(p => p?.key);
    const invalidPermissions = permissionKeys.filter(p => !validPermissionKeys.includes(p));
    
    if (invalidPermissions.length > 0) {
      throw new BadRequestException(`Invalid permissions: ${invalidPermissions.join(', ')}`);
    }
  }
}
