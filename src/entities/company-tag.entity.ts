import { Entity, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Company } from './company.entity';
import { Tag } from './tag.entity';

@Entity('company_tags')
export class CompanyTag {
  @PrimaryColumn({ type: 'bigint' })
  company_id: number;

  @PrimaryColumn({ type: 'bigint' })
  tag_id: number;

  @ManyToOne(() => Company, (company) => company.companyTags)
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @ManyToOne(() => Tag, (tag) => tag.companyTags)
  @JoinColumn({ name: 'tag_id' })
  tag: Tag;
}

