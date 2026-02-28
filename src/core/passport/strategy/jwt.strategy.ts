import { JwtPayload } from '@core/types/user.interface';
import {
  Injectable,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigHelper } from '../../helper/config.helper';
import { UserStatus } from '@core/types/user.enum';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly config: ConfigHelper) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.jwtSecret,
    });
  }

  async validate(payload: JwtPayload) {
    if (!payload.sub || !payload.email) {
      throw new UnauthorizedException();
    }

    if (payload.status === UserStatus.SUSPENDED) {
      throw new ForbiddenException('Account is suspended');
    }

    if (payload.status !== UserStatus.ACTIVE) {
      throw new ForbiddenException('Account is not active');
    }

    return {
      userId: payload.sub,
      email: payload.email,
      name: payload.name,
      is_admin: payload.is_admin,
      status: payload.status,
    };
  }
}
