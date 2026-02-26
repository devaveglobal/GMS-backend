import { ModuleEntity } from '@feature/module/entity/module.entity';
import { PermissionEntity } from '@feature/permission/entity/permission.entity';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedService } from './seed.service';

@Module({
  imports: [TypeOrmModule.forFeature([ModuleEntity, PermissionEntity])],
  providers: [SeedService],
  exports: [SeedService],
})
export class SeedModule {}
