import { Module } from '@nestjs/common';
import { FeatureModule } from './feature/feature.module';
import { CoreModule } from './core/core.module';

@Module({
  imports: [FeatureModule, CoreModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
