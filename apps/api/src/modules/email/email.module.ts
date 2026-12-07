// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Global, Module } from '@nestjs/common';
import { EmailService } from './email.service';

@Global()
@Module({ providers: [EmailService], exports: [EmailService] })
export class EmailModule {}
