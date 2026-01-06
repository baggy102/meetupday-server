import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { MeetupRequest } from './meetup-request.entity';

export enum MeetupDateType {
  CANDIDATE = 'CANDIDATE',
  FINAL = 'FINAL',
}

@Entity('meetup_dates')
export class MeetupDate {
  @PrimaryGeneratedColumn('bigint')
  id: number;

  @Column({ type: 'bigint' })
  meetup_request_id: number;

  @ManyToOne(() => MeetupRequest, (request) => request.meetupDates)
  @JoinColumn({ name: 'meetup_request_id' })
  meetupRequest: MeetupRequest;

  @Column({ type: 'datetime' })
  start_at: Date;

  @Column({ type: 'datetime' })
  end_at: Date;

  @Column({
    type: 'enum',
    enum: MeetupDateType,
    default: MeetupDateType.CANDIDATE,
  })
  type: MeetupDateType;

  @Column({ type: 'int', nullable: true })
  priority: number;

  @CreateDateColumn({ type: 'datetime' })
  created_at: Date;
}

