import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ModuleController } from './controller/module.controller';
import { ModuleService } from './service/module.service';
import { ModuleRepository } from './repository/module.repository';
import { ModuleEntity } from './entity/module.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ModuleEntity])],
  controllers: [ModuleController],
  providers: [ModuleService, ModuleRepository],
  exports: [ModuleService],
})
export class ModuleFeatureModule {}
