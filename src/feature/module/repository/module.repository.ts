import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ModuleEntity } from '../entity/module.entity';

@Injectable()
export class ModuleRepository {
  constructor(
    @InjectRepository(ModuleEntity)
    private readonly repository: Repository<ModuleEntity>,
  ) {}

  find(): Promise<ModuleEntity[]> {
    return this.repository.find();
  }

  findOneBy(where: any): Promise<ModuleEntity | null> {
    return this.repository.findOneBy(where);
  }
}
