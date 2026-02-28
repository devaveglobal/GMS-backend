import { Entity, Column, Index } from 'typeorm';
import { ObjectId } from 'mongodb';
import { BaseEntity } from '../../../core/entity/base.entity';
import { UserStatus } from '@core/types/user.enum';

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

  @Column({ type: 'enum', enum: UserStatus, default: UserStatus.ACTIVE })
  status: UserStatus;

  @Column({ name: 'must_change_password', default: false })
  must_change_password: boolean;

  @Column({ name: 'last_login_at', nullable: true })
  last_login_at: Date | null;
}
