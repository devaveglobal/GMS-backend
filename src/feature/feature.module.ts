import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { ModuleFeatureModule } from './module/module.module';
import { PermissionModule } from './permission/permission.module';

@Module({
  imports: [UserModule, AuthModule, ModuleFeatureModule, PermissionModule],
  controllers: [],
  providers: [],
  exports: [UserModule, AuthModule, ModuleFeatureModule, PermissionModule],
})
export class FeatureModule {}
