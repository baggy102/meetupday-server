import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { CompaniesModule } from './companies/companies.module';
import { TagsModule } from './tags/tags.module';
import { MeetupRequestsModule } from './meetup-requests/meetup-requests.module';
import { SubscriptionsModule } from './subscriptions/subscriptions.module';
import { PaymentsModule } from './payments/payments.module';
import { ReportsModule } from './reports/reports.module';
import { Company } from './entities/company.entity';
import { CompanyProfile } from './entities/company-profile.entity';
import { Tag } from './entities/tag.entity';
import { CompanyTag } from './entities/company-tag.entity';
import { MeetupRequest } from './entities/meetup-request.entity';
import { MeetupDate } from './entities/meetup-date.entity';
import { Subscription } from './entities/subscription.entity';
import { Payment } from './entities/payment.entity';
import { Report } from './entities/report.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST') || 'localhost',
        port: configService.get<number>('DB_PORT') || 3306,
        username: configService.get<string>('DB_USERNAME') || 'root',
        password: configService.get<string>('DB_PASSWORD') || '',
        database: configService.get<string>('DB_DATABASE') || 'meetupday',
        entities: [
          Company,
          CompanyProfile,
          Tag,
          CompanyTag,
          MeetupRequest,
          MeetupDate,
          Subscription,
          Payment,
          Report,
        ],
        synchronize: configService.get<string>('NODE_ENV') !== 'production',
        logging: configService.get<string>('NODE_ENV') === 'development',
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    CompaniesModule,
    TagsModule,
    MeetupRequestsModule,
    SubscriptionsModule,
    PaymentsModule,
    ReportsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
