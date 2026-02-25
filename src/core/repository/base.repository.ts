import {
  Repository,
  ObjectLiteral,
  DeepPartial,
  UpdateResult,
  DeleteResult,
} from 'typeorm';
import { Injectable } from '@nestjs/common';

@Injectable()
export abstract class BaseRepository<Entity extends ObjectLiteral> {
  constructor(protected readonly repository: Repository<Entity>) {}

  find(): Promise<Entity[]> {
    return this.repository.find();
  }

  findOneBy(where: any): Promise<Entity | null> {
    return this.repository.findOneBy(where);
  }

  async findOneOrFail(id: string | ObjectLiteral): Promise<Entity> {
    const entity = await this.repository.findOneBy({ _id: id } as any);
    if (!entity) throw new Error('Entity not found');
    return entity;
  }

  create(data: DeepPartial<Entity>): Entity {
    return this.repository.create(data);
  }

  save(entity: Entity): Promise<Entity> {
    return this.repository.save(entity);
  }

  update(id: string, data: Partial<Entity>): Promise<UpdateResult> {
    return this.repository.update(id, data);
  }

  delete(id: string): Promise<DeleteResult> {
    return this.repository.delete(id);
  }

  async softDeleteById(id: string): Promise<void> {
    await this.repository.update(
      { _id: id } as any,
      { deletedAt: new Date() } as any,
    );
  }
}
