import { Entity, Column, Index } from 'typeorm';
import { ObjectId } from 'mongodb';
import { BaseEntity } from '../../../core/entity/base.entity';

@Entity('users')
export class UserEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ name: 'role_id', nullable: true })
  role_id: ObjectId | null;

  @Column({ name: 'is_admin', default: false })
  is_admin: boolean;
}
