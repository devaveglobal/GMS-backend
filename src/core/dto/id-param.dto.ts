import { IsObjectId } from '@core/validators/is-objectid.validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import { ObjectId } from 'mongodb';

export class IdParamDto {
  @ApiProperty({ example: '507f1f77bcf86cd799439011' })
  @IsNotEmpty()
  @IsObjectId()
  id: ObjectId;
}
