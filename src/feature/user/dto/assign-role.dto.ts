import { IsObjectId } from '@core/validators/is-objectid.validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty } from 'class-validator';
import { ObjectId } from 'mongodb';

export class AssignRoleDto {
  @ApiProperty({ example: '507f1f77bcf86cd799439011' })
  @IsNotEmpty()
  @IsObjectId()
  @Transform(({ value }) => new ObjectId(value))
  role_id: ObjectId;

  @ApiProperty({ example: '507f1f77bcf86cd799439011' })
  @IsNotEmpty()
  @IsObjectId()
  @Transform(({ value }) => new ObjectId(value))
  user_id: ObjectId;
}
