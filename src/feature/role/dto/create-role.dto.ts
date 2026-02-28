import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsArray, ArrayNotEmpty } from 'class-validator';
import { Trim } from '@core/validators/trim.decorator';
import { IsUniqueArray } from '@core/validators/is-unique-array.validator';

export class CreateRoleDto {
  @ApiProperty({ example: 'Manager' })
  @IsString()
  @IsNotEmpty()
  @Trim()
  name: string;

  @ApiProperty({ example: 'Manager role with limited permissions' })
  @IsString()
  @IsNotEmpty()
  @Trim()
  description: string;

  @ApiProperty({ example: ['members:read', 'members:create'] })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  @IsUniqueArray({ message: 'Permissions must be unique' })
  permissions: string[];
}
