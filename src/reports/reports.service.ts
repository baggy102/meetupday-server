import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Report, ReportStatus } from '../entities/report.entity';
import { CreateReportDto } from './dto/report.dto';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Report)
    private reportRepository: Repository<Report>,
  ) {}

  async create(createReportDto: CreateReportDto): Promise<Report> {
    const report = this.reportRepository.create(createReportDto);
    return this.reportRepository.save(report);
  }

  async findAll(): Promise<Report[]> {
    return this.reportRepository.find({ relations: ['targetCompany'] });
  }

  async findOne(id: number): Promise<Report> {
    const report = await this.reportRepository.findOne({
      where: { id },
      relations: ['targetCompany'],
    });

    if (!report) {
      throw new NotFoundException(`Report with ID ${id} not found`);
    }

    return report;
  }

  async findByCompany(companyId: number): Promise<Report[]> {
    return this.reportRepository.find({
      where: { target_company_id: companyId },
      relations: ['targetCompany'],
      order: { created_at: 'DESC' },
    });
  }

  async updateStatus(id: number, status: ReportStatus): Promise<Report> {
    const report = await this.findOne(id);
    report.status = status;
    return this.reportRepository.save(report);
  }
}

