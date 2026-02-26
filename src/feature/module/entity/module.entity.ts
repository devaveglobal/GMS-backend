import { Entity, Column } from 'typeorm';
import { BaseEntity } from '@core/entity/base.entity';

@Entity('modules')
export class ModuleEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({ unique: true })
  slug: string;
}
