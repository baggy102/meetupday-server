import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';
import { CompanyTag } from './company-tag.entity';

export enum TagType {
  INDUSTRY = 'INDUSTRY',
  TECH = 'TECH',
  REGION = 'REGION',
  INTEREST = 'INTEREST',
}

@Entity('tags')
export class Tag {
  @PrimaryGeneratedColumn('bigint')
  id: number;

  @Column({
    type: 'enum',
    enum: TagType,
  })
  type: TagType;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @OneToMany(() => CompanyTag, (companyTag) => companyTag.tag)
  companyTags: CompanyTag[];
}

