import { IsInt, IsString, IsEnum, IsOptional } from 'class-validator';
import { ReportStatus } from '../../entities/report.entity';

export class CreateReportDto {
  @IsInt()
  target_company_id: number;

  @IsString()
  reason: string;

  @IsEnum(ReportStatus)
  @IsOptional()
  status?: ReportStatus;
}

