import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Company } from './company.entity';

export enum CompanyStage {
  IDEA = 'IDEA',
  SEED = 'SEED',
  SERIES_A = 'SERIES_A',
  GROWTH = 'GROWTH',
}

@Entity('company_profiles')
export class CompanyProfile {
  @PrimaryGeneratedColumn('bigint')
  id: number;

  @Column({ type: 'bigint' })
  company_id: number;

  @ManyToOne(() => Company, (company) => company.profile)
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: CompanyStage,
    nullable: true,
  })
  stage: CompanyStage;

  @Column({ type: 'varchar', length: 255, nullable: true })
  website_url: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  pdf_url: string;

  @Column({ type: 'json', nullable: true })
  media_json: any;

  @CreateDateColumn({ type: 'datetime' })
  created_at: Date;

  @UpdateDateColumn({ type: 'datetime' })
  updated_at: Date;
}

