import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MeetupRequestsService } from './meetup-requests.service';
import { MeetupRequestsController } from './meetup-requests.controller';
import { MeetupRequest } from '../entities/meetup-request.entity';
import { MeetupDate } from '../entities/meetup-date.entity';
import { CompaniesModule } from '../companies/companies.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([MeetupRequest, MeetupDate]),
    CompaniesModule,
  ],
  controllers: [MeetupRequestsController],
  providers: [MeetupRequestsService],
  exports: [MeetupRequestsService],
})
export class MeetupRequestsModule {}

