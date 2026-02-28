import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { ModuleFeatureModule } from './module/module.module';
import { PermissionModule } from './permission/permission.module';
import { RoleModule } from './role/role.module';

@Module({
  imports: [UserModule, AuthModule, ModuleFeatureModule, PermissionModule, RoleModule],
  controllers: [],
  providers: [],
  exports: [UserModule, AuthModule, ModuleFeatureModule, PermissionModule, RoleModule],
})
export class FeatureModule {}
