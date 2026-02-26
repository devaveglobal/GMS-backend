import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Auth } from '@core/passport/decorator/auth.decorator';
import { ModuleService } from '../service/module.service';
import { ModuleEntity } from '../entity/module.entity';

@ApiTags('Modules')
@Controller('modules')
export class ModuleController {
  constructor(private readonly moduleService: ModuleService) {}

  @Get()
  @Auth()
  @ApiOperation({ summary: 'Get all modules' })
  @ApiResponse({ status: 200, description: 'Return all modules' })
  findAll(): Promise<ModuleEntity[]> {
    return this.moduleService.findAll();
  }
}
