import {
  Repository,
  ObjectLiteral,
  DeepPartial,
  UpdateResult,
  DeleteResult,
  FindManyOptions,
} from 'typeorm';
import { Injectable } from '@nestjs/common';
import { PaginatedData } from '../types/paginated-data.interface';
import { createPaginatedResponse, calculateSkip } from '../helper/pagination.helper';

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

  async findPaginated(
    page: number = 1,
    limit: number = 10,
    options?: FindManyOptions<Entity>,
  ): Promise<PaginatedData<Entity>> {
    // Ensure page and limit are integers
    const pageInt = parseInt(String(page), 10) || 1;
    const limitInt = parseInt(String(limit), 10) || 10;
    
    const skip = calculateSkip(pageInt, limitInt);
    
    const findOptions: FindManyOptions<Entity> = {
      ...options,
      skip: skip,
      take: limitInt,
    };
    
    const [data, total] = await this.repository.findAndCount(findOptions);

    return createPaginatedResponse(data, { page: pageInt, limit: limitInt, total });
  }

  async count(where?: any): Promise<number> {
    return this.repository.count({ where });
  }
}
