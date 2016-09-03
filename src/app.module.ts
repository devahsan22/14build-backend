import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmConfigService } from './core/providers/database.service';
import { UsersModule } from './api/users/users.module';
import { PaginationService } from './core/pagination/pagination.service';
import { EmailService } from './api/email/email.service';
import { S3Service } from './api/s3/s3.service';
import { S3Module } from './api/s3/s3.module';
import { NetworkingModule } from './api/networking/networking.module';
import { ProjectsModule } from './api/projects/projects.module';
import { TendersModule } from './api/tenders/tenders.module';
import { SoqClientModule } from './api/soq-client/soq-client.module';
import { SoqBidModule } from './api/soq-bidder/soq-bid.module';
import { OnsiteManagementModule } from './api/onsite-management/onsite-management.module';
import { TwilioModule } from './api/twillio/twilio.module';
// import { AppGateway } from './api/app/app.gateway';

@Module({
  imports: [
    // global availability of configurations
    ConfigModule.forRoot({ isGlobal: true }),

    // Configuring TypeORM module asynchronously using a custom service
    TypeOrmModule.forRootAsync({
      useClass: TypeOrmConfigService,
      imports: undefined
    }),
    UsersModule,
    S3Module,
    NetworkingModule,
    ProjectsModule,
    TendersModule,
    SoqClientModule,
    SoqBidModule,
    OnsiteManagementModule,
    TwilioModule,
  ],
  controllers: [AppController],
  providers: [AppService, PaginationService, EmailService, S3Service,
    //  AppGateway
    ],
})
export class AppModule {}
