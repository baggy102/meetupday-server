import { IsEmail, IsString, IsOptional, IsEnum } from 'class-validator';
import { CompanyStatus } from '../../entities/company.entity';

export class CreateCompanyDto {
  @IsEmail()
  email: string;

  @IsString()
  password_hash: string;

  @IsString()
  @IsOptional()
  company_name?: string;

  @IsString()
  business_number: string;

  @IsString()
  @IsOptional()
  contact_name?: string;

  @IsString()
  @IsOptional()
  contact_phone?: string;

  @IsEnum(CompanyStatus)
  @IsOptional()
  status?: CompanyStatus;
}

export class UpdateCompanyDto {
  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  company_name?: string;

  @IsString()
  @IsOptional()
  contact_name?: string;

  @IsString()
  @IsOptional()
  contact_phone?: string;

  @IsEnum(CompanyStatus)
  @IsOptional()
  status?: CompanyStatus;
}

