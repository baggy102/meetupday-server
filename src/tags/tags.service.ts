import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tag, TagType } from '../entities/tag.entity';
import { CompanyTag } from '../entities/company-tag.entity';
import { CreateTagDto } from './dto/tag.dto';

@Injectable()
export class TagsService {
  constructor(
    @InjectRepository(Tag)
    private tagRepository: Repository<Tag>,
    @InjectRepository(CompanyTag)
    private companyTagRepository: Repository<CompanyTag>,
  ) {}

  async create(createTagDto: CreateTagDto): Promise<Tag> {
    const tag = this.tagRepository.create(createTagDto);
    return this.tagRepository.save(tag);
  }

  async findAll(): Promise<Tag[]> {
    return this.tagRepository.find();
  }

  async findByType(type: TagType): Promise<Tag[]> {
    return this.tagRepository.find({ where: { type } });
  }

  async findOne(id: number): Promise<Tag> {
    const tag = await this.tagRepository.findOne({ where: { id } });
    if (!tag) {
      throw new NotFoundException(`Tag with ID ${id} not found`);
    }
    return tag;
  }

  async addTagToCompany(companyId: number, tagId: number): Promise<CompanyTag> {
    const companyTag = this.companyTagRepository.create({
      company_id: companyId,
      tag_id: tagId,
    });
    return this.companyTagRepository.save(companyTag);
  }

  async removeTagFromCompany(companyId: number, tagId: number): Promise<void> {
    await this.companyTagRepository.delete({
      company_id: companyId,
      tag_id: tagId,
    });
  }

  async getCompanyTags(companyId: number): Promise<Tag[]> {
    const companyTags = await this.companyTagRepository.find({
      where: { company_id: companyId },
      relations: ['tag'],
    });
    return companyTags.map((ct) => ct.tag);
  }
}

