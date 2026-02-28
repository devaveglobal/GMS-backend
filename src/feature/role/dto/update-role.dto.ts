import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsArray } from 'class-validator';
import { Trim } from '@core/validators/trim.decorator';
import { IsUniqueArray } from '@core/validators/is-unique-array.validator';
import { IdParamDto } from '@core/dto/id-param.dto';

export class UpdateRoleDto extends IdParamDto {
  @ApiPropertyOptional({ example: 'Manager' })
  @IsString()
  @IsOptional()
  @Trim()
  name?: string;

  @ApiPropertyOptional({ example: 'Manager role with limited permissions' })
  @IsString()
  @IsOptional()
  @Trim()
  description?: string;

  @ApiPropertyOptional({ example: ['members:read', 'members:create'] })
  @IsArray()
  @IsOptional()
  @IsString({ each: true })
  @IsUniqueArray({ message: 'Permissions must be unique' })
  permissions?: string[];
}
