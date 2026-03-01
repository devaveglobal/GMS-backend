import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '@core/entity/base.entity';

@Entity('roles')
export class RoleEntity extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column()
  description: string;

  @Column({ type: 'array', default: [] })
  permissions: string[];

  @Column({ default: 1 })
  version: number;

  @Column({ name: 'is_system_core', default: false })
  is_system_core: boolean;
}
