import { Module } from '@nestjs/common';
import { TwilioService } from './twilio.service';
import { TwilioController } from './twilio.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Sms } from 'src/entities/sms.entity';
import { User } from 'src/entities/users.entity';

@Module({
  imports:[
    TypeOrmModule.forFeature([
      Sms,
      User
    ]),
  ],
  providers: [TwilioService],
  controllers: [TwilioController]
})
export class TwilioModule {}
