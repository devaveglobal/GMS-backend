import { UserStatus } from './user.enum';

export interface JwtPayload {
  sub: string;
  email: string;
  name: string;
  is_admin: boolean;
  status: UserStatus;
}