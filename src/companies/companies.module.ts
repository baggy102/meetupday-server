import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CompaniesService } from './companies.service';
import { CompaniesController } from './companies.controller';
import { Company } from '../entities/company.entity';
import { CompanyProfile } from '../entities/company-profile.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Company, CompanyProfile])],
  controllers: [CompaniesController],
  providers: [CompaniesService],
  exports: [CompaniesService],
})
export class CompaniesModule {}

