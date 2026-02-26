import { Global, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './strategy/jwt.strategy';
import { ConfigHelper } from '../helper/config.helper';

@Global()
@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      inject: [ConfigHelper],
      useFactory: (config: ConfigHelper) => ({
        secret: config.jwtSecret,
        signOptions: { expiresIn: config.jwtExpiration as unknown as number },
      }),
    }),
  ],
  providers: [JwtStrategy],
  exports: [JwtModule, PassportModule],
})
export class PassportCoreModule {}
