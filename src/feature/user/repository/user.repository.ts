import { PaginatedData } from '@core/types';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../../core/repository/base.repository';
import { GetUsersDto } from '../dto/get-users.dto';
import { UserEntity } from '../entity/user.entity';

@Injectable()
export class UserRepository extends BaseRepository<UserEntity> {
  constructor(
    @InjectRepository(UserEntity)
    protected readonly repository: Repository<UserEntity>,
  ) {
    super(repository);
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    try {
      return this.repository.findOneBy({ email });
    } catch (error) {
      console.log('Error finding user by email:', error);
      throw error;
    }
  }

  async findUsers(dto: GetUsersDto): Promise<PaginatedData<UserEntity>> {
    const where: any = {
      is_admin: false,
    };

    if (dto.status) {
      where.status = dto.status;
    }

    if (dto.search) {
      const searchPattern = { $regex: dto.search, $options: 'i' };
      where.$or = [{ name: searchPattern }, { email: searchPattern }];
    }

    return this.findPaginated(dto.page, dto.limit, {
      where,
      select: [
        '_id',
        'name',
        'email',
        'role_id',
        'is_admin',
        'status',
        'must_change_password',
        'last_login_at',
        'created_at',
        'updated_at',
      ],
    });
  }
}
