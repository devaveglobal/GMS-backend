import { createParamDecorator, ExecutionContext, BadRequestException } from '@nestjs/common';
import { ObjectId } from 'mongodb';

export const ParseObjectId = createParamDecorator(
  (paramName: string = 'id', ctx: ExecutionContext): ObjectId => {
    const request = ctx.switchToHttp().getRequest();
    const id = request.query[paramName] || request.params[paramName] || request.body[paramName];

    if (!id) {
      throw new BadRequestException(`${paramName} is required`);
    }

    if (!ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ObjectId format');
    }

    return new ObjectId(id);
  },
);
