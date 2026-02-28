import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { IsAdmin } from '@core/passport/decorator/is-admin.decorator';
import { PaginationDto } from '@core/dto/pagination.dto';
import { IdParamDto } from '@core/dto/id-param.dto';
import { RoleService } from '../service/role.service';
import { CreateRoleDto } from '../dto/create-role.dto';
import { UpdateRoleDto } from '../dto/update-role.dto';
import { RoleEntity } from '../entity/role.entity';
import { PaginatedData } from '@core/types';

@ApiTags('Roles')
@Controller('roles')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Post()
  @IsAdmin()
  @ApiOperation({ summary: 'Create new role' })
  @ApiResponse({ status: 201, description: 'Role created successfully' })
  @ApiResponse({ status: 403, description: 'Admin access required' })
  @ApiResponse({ status: 409, description: 'Role name already exists' })
  create(@Body() dto: CreateRoleDto): Promise<RoleEntity> {
    return this.roleService.create(dto);
  }

  @Get('get-by-id')
  @IsAdmin()
  @ApiOperation({ summary: 'Get role by id' })
  @ApiQuery({ name: 'id', required: true, type: String, description: 'Role ObjectId' })
  @ApiResponse({ status: 200, description: 'Return role' })
  @ApiResponse({ status: 403, description: 'Admin access required' })
  @ApiResponse({ status: 404, description: 'Role not found' })
  findOne(@Query() query: IdParamDto): Promise<RoleEntity> {
    return this.roleService.findOne(query.id);
  }

  @Get()
  @IsAdmin()
  @ApiOperation({ summary: 'Get all roles' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse({ status: 200, description: 'Return all roles' })
  @ApiResponse({ status: 403, description: 'Admin access required' })
  findAll(
    @Query() pagination: PaginationDto,
  ): Promise<PaginatedData<RoleEntity>> {
    return this.roleService.findAll(pagination);
  }

  @Put()
  @IsAdmin()
  @ApiOperation({ summary: 'Update role' })
  @ApiResponse({ status: 200, description: 'Role updated successfully' })
  @ApiResponse({ status: 403, description: 'Admin access required' })
  @ApiResponse({ status: 404, description: 'Role not found' })
  @ApiResponse({ status: 409, description: 'Role name already exists' })
  update(@Body() dto: UpdateRoleDto): Promise<RoleEntity> {
    return this.roleService.update(dto);
  }

  @Delete()
  @IsAdmin()
  @ApiOperation({ summary: 'Delete role' })
  @ApiQuery({ name: 'id', required: true, type: String, description: 'Role ObjectId' })
  @ApiResponse({ status: 200, description: 'Role deleted successfully' })
  @ApiResponse({ status: 403, description: 'Admin access required' })
  @ApiResponse({ status: 404, description: 'Role not found' })
  async delete(@Query() query: IdParamDto): Promise<{ message: string }> {
    await this.roleService.delete(query.id);
    return { message: 'Role deleted successfully' };
  }
}
