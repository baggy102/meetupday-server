import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Company } from './company.entity';
import { MeetupDate } from './meetup-date.entity';

export enum MeetupRequestStatus {
  REQUESTED = 'REQUESTED',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
  CANCELED = 'CANCELED',
}

@Entity('meetup_requests')
export class MeetupRequest {
  @PrimaryGeneratedColumn('bigint')
  id: number;

  @Column({ type: 'bigint' })
  requester_company_id: number;

  @Column({ type: 'bigint' })
  receiver_company_id: number;

  @ManyToOne(() => Company, (company) => company.sentMeetupRequests)
  @JoinColumn({ name: 'requester_company_id' })
  requesterCompany: Company;

  @ManyToOne(() => Company, (company) => company.receivedMeetupRequests)
  @JoinColumn({ name: 'receiver_company_id' })
  receiverCompany: Company;

  @Column({
    type: 'enum',
    enum: MeetupRequestStatus,
    default: MeetupRequestStatus.REQUESTED,
  })
  status: MeetupRequestStatus;

  @Column({ type: 'text', nullable: true })
  message: string;

  @CreateDateColumn({ type: 'datetime' })
  created_at: Date;

  @UpdateDateColumn({ type: 'datetime' })
  updated_at: Date;

  @OneToMany(() => MeetupDate, (meetupDate) => meetupDate.meetupRequest)
  meetupDates: MeetupDate[];
}

