import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Company } from './company.entity';

export enum ReportStatus {
  PENDING = 'PENDING',
  RESOLVED = 'RESOLVED',
}

@Entity('reports')
export class Report {
  @PrimaryGeneratedColumn('bigint')
  id: number;

  @Column({ type: 'bigint' })
  target_company_id: number;

  @ManyToOne(() => Company, (company) => company.reports)
  @JoinColumn({ name: 'target_company_id' })
  targetCompany: Company;

  @Column({ type: 'text' })
  reason: string;

  @Column({
    type: 'enum',
    enum: ReportStatus,
    default: ReportStatus.PENDING,
  })
  status: ReportStatus;

  @CreateDateColumn({ type: 'datetime' })
  created_at: Date;
}

