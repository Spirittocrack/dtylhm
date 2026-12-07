// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Global, Module } from '@nestjs/common';
import { APP_CONFIG, loadConfig } from './env';

@Global()
@Module({
  providers: [{ provide: APP_CONFIG, useFactory: () => loadConfig() }],
  exports: [APP_CONFIG],
})
export class ConfigModule {}
