import { Entity, Column, Index } from 'typeorm';
import { ObjectId } from 'mongodb';
import { BaseEntity } from '@core/entity/base.entity';
import { PermissionAction } from '@core/types';

@Entity('permissions')
@Index(['module', 'action'], { unique: true })
export class PermissionEntity extends BaseEntity {
  @Column({ name: 'module_id' })
  module_id: ObjectId;

  @Column()
  module: string;

  @Column({ type: 'enum', enum: PermissionAction })
  action: PermissionAction;

  @Column({ unique: true })
  key: string;

  @Column({ name: 'is_active', default: true })
  is_active: boolean;
}
