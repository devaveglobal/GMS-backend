import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Auth } from '@core/passport/decorator/auth.decorator';
import { PermissionService } from '../service/permission.service';
import { PermissionEntity } from '../entity/permission.entity';
import { CurrentUser } from '@core/passport/decorator/current-user.decorator';

@ApiTags('Permissions')
@Controller('permissions')
export class PermissionController {
  constructor(private readonly permissionService: PermissionService) {}

  @Get()
  @Auth()
  @ApiOperation({ summary: 'Get all permissions' })
  @ApiResponse({ status: 200, description: 'Return all permissions' })
  findAll(@CurrentUser() user: any): Promise<PermissionEntity[]> {
    return this.permissionService.findAll();
  }
}
