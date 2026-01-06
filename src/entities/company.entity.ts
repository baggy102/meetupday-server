import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  OneToMany,
} from 'typeorm';
import { CompanyProfile } from './company-profile.entity';
import { CompanyTag } from './company-tag.entity';
import { MeetupRequest } from './meetup-request.entity';
import { Subscription } from './subscription.entity';
import { Payment } from './payment.entity';
import { Report } from './report.entity';

export enum CompanyStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED',
}

@Entity('companies')
export class Company {
  @PrimaryGeneratedColumn('bigint')
  id: number;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  password_hash: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  company_name: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  business_number: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  contact_name: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  contact_phone: string;

  @Column({
    type: 'enum',
    enum: CompanyStatus,
    default: CompanyStatus.PENDING,
  })
  status: CompanyStatus;

  @Column({ type: 'datetime', nullable: true })
  verified_at: Date;

  @CreateDateColumn({ type: 'datetime' })
  created_at: Date;

  @UpdateDateColumn({ type: 'datetime' })
  updated_at: Date;

  @OneToOne(() => CompanyProfile, (profile) => profile.company)
  profile: CompanyProfile;

  @OneToMany(() => CompanyTag, (companyTag) => companyTag.company)
  companyTags: CompanyTag[];

  @OneToMany(() => MeetupRequest, (request) => request.requesterCompany)
  sentMeetupRequests: MeetupRequest[];

  @OneToMany(() => MeetupRequest, (request) => request.receiverCompany)
  receivedMeetupRequests: MeetupRequest[];

  @OneToMany(() => Subscription, (subscription) => subscription.company)
  subscriptions: Subscription[];

  @OneToMany(() => Payment, (payment) => payment.company)
  payments: Payment[];

  @OneToMany(() => Report, (report) => report.targetCompany)
  reports: Report[];
}

