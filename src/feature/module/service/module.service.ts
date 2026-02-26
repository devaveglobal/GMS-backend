import { Injectable } from '@nestjs/common';
import { ModuleRepository } from '../repository/module.repository';
import { ModuleEntity } from '../entity/module.entity';

@Injectable()
export class ModuleService {
  constructor(private readonly moduleRepository: ModuleRepository) {}

  async findAll(): Promise<ModuleEntity[]> {
    return this.moduleRepository.find();
  }
}
