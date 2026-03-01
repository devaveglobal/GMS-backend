import { IsAdmin } from '@core/passport/decorator/is-admin.decorator';
import { PaginatedData } from '@core/types';
import {
  Body,
  Controller,
  Get,
  Patch,
  Post,
  Query
} from '@nestjs/common';
import {
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags
} from '@nestjs/swagger';
import { AssignRoleDto } from '../dto/assign-role.dto';
import { CreateUserDto } from '../dto/create-user.dto';
import { GetUsersDto } from '../dto/get-users.dto';
import { UserEntity } from '../entity/user.entity';
import { UserService } from '../service/user.service';

@ApiTags('Users')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @IsAdmin()
  @ApiOperation({ summary: 'Create user (Admin only)' })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  @ApiResponse({ status: 403, description: 'Admin access required' })
  @ApiResponse({ status: 409, description: 'Email already exists' })
  @ApiResponse({ status: 404, description: 'Role not found' })
  create(@Body() dto: CreateUserDto): Promise<UserEntity> {
    return this.userService.create(dto);
  }

  @Get()
  @IsAdmin()
  @ApiOperation({ summary: 'Get all users (Admin only)' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({
    name: 'search',
    required: false,
    type: String,
    description: 'Search by name or email',
  })
  @ApiQuery({
    name: 'status',
    required: false,
    enum: ['active', 'pending', 'inactive', 'suspended'],
  })
  @ApiResponse({ status: 200, description: 'Return all users' })
  findAll(@Query() dto: GetUsersDto): Promise<PaginatedData<UserEntity>> {
    return this.userService.findAll(dto);
  }
  
  @Patch('assign-role')
  @IsAdmin()
  @ApiOperation({ summary: 'Assign role to user (Admin only)' })
  @ApiResponse({ status: 200, description: 'Role assigned successfully' })
  @ApiResponse({ status: 403, description: 'Admin access required' })
  @ApiResponse({ status: 404, description: 'User or Role not found' })
  assignRole(@Body() dto: AssignRoleDto): Promise<UserEntity> {
    return this.userService.assignRole(dto);
  }
}
