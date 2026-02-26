import { Injectable, Logger } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { ModuleEntity } from '@feature/module/entity/module.entity';
import { PermissionEntity } from '@feature/permission/entity/permission.entity';
import { PermissionAction } from '@core/types';
import { modulesData } from './modules.seed';

@Injectable()
export class SeedService {
  private readonly logger = new Logger(SeedService.name);

  constructor(private readonly dataSource: DataSource) {}

  async seed() {
    await this.seedModules();
    await this.seedPermissions();
    this.logger.log('✅ Seeding completed');
  }

  private async seedModules() {
    const moduleRepo = this.dataSource.getRepository(ModuleEntity);
    const count = await moduleRepo.count();

    if (count === 0) {
      await moduleRepo.save(modulesData);
      this.logger.log('✅ Modules seeded');
    } else {
      this.logger.log('⏭️  Modules already exist');
    }
  }

  private async seedPermissions() {
    const permissionRepo = this.dataSource.getRepository(PermissionEntity);
    const moduleRepo = this.dataSource.getRepository(ModuleEntity);
    const count = await permissionRepo.count();

    if (count === 0) {
      const modules = await moduleRepo.find();
      const moduleMap = new Map(modules.map((m) => [m.slug, m._id]));

      const permissionsData = [
        // Dashboard
        {
          module_id: moduleMap.get('dashboard'),
          module: 'dashboard',
          action: PermissionAction.READ,
          key: 'dashboard:read',
        },
        {
          module_id: moduleMap.get('dashboard'),
          module: 'dashboard',
          action: PermissionAction.UPDATE,
          key: 'dashboard:update',
        },
        {
          module_id: moduleMap.get('dashboard'),
          module: 'dashboard',
          action: PermissionAction.DELETE,
          key: 'dashboard:delete',
        },
        {
          module_id: moduleMap.get('dashboard'),
          module: 'dashboard',
          action: PermissionAction.CREATE,
          key: 'dashboard:create',
        },

        // Members
        {
          module_id: moduleMap.get('members'),
          module: 'members',
          action: PermissionAction.CREATE,
          key: 'members:create',
        },
        {
          module_id: moduleMap.get('members'),
          module: 'members',
          action: PermissionAction.READ,
          key: 'members:read',
        },
        {
          module_id: moduleMap.get('members'),
          module: 'members',
          action: PermissionAction.UPDATE,
          key: 'members:update',
        },
        {
          module_id: moduleMap.get('members'),
          module: 'members',
          action: PermissionAction.DELETE,
          key: 'members:delete',
        },

        // Trainers
        {
          module_id: moduleMap.get('trainers'),
          module: 'trainers',
          action: PermissionAction.CREATE,
          key: 'trainers:create',
        },
        {
          module_id: moduleMap.get('trainers'),
          module: 'trainers',
          action: PermissionAction.READ,
          key: 'trainers:read',
        },
        {
          module_id: moduleMap.get('trainers'),
          module: 'trainers',
          action: PermissionAction.UPDATE,
          key: 'trainers:update',
        },
        {
          module_id: moduleMap.get('trainers'),
          module: 'trainers',
          action: PermissionAction.DELETE,
          key: 'trainers:delete',
        },

        // Finance
        {
          module_id: moduleMap.get('finance'),
          module: 'finance',
          action: PermissionAction.CREATE,
          key: 'finance:create',
        },
        {
          module_id: moduleMap.get('finance'),
          module: 'finance',
          action: PermissionAction.READ,
          key: 'finance:read',
        },
        {
          module_id: moduleMap.get('finance'),
          module: 'finance',
          action: PermissionAction.UPDATE,
          key: 'finance:update',
        },
        {
          module_id: moduleMap.get('finance'),
          module: 'finance',
          action: PermissionAction.DELETE,
          key: 'finance:delete',
        },

        // Roles
        {
          module_id: moduleMap.get('roles'),
          module: 'roles',
          action: PermissionAction.CREATE,
          key: 'roles:create',
        },
        {
          module_id: moduleMap.get('roles'),
          module: 'roles',
          action: PermissionAction.READ,
          key: 'roles:read',
        },
        {
          module_id: moduleMap.get('roles'),
          module: 'roles',
          action: PermissionAction.UPDATE,
          key: 'roles:update',
        },
        {
          module_id: moduleMap.get('roles'),
          module: 'roles',
          action: PermissionAction.DELETE,
          key: 'roles:delete',
        },
      ];

      await permissionRepo.save(permissionsData);
      this.logger.log('✅ Permissions seeded');
    } else {
      this.logger.log('⏭️  Permissions already exist');
    }
  }
}
