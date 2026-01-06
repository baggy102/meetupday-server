import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TagsService } from './tags.service';
import { TagsController } from './tags.controller';
import { Tag } from '../entities/tag.entity';
import { CompanyTag } from '../entities/company-tag.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Tag, CompanyTag])],
  controllers: [TagsController],
  providers: [TagsService],
  exports: [TagsService],
})
export class TagsModule {}

