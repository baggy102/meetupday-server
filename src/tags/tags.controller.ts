import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { TagsService } from './tags.service';
import { CreateTagDto } from './dto/tag.dto';
import { TagType } from '../entities/tag.entity';

@Controller('tags')
export class TagsController {
  constructor(private readonly tagsService: TagsService) {}

  @Post()
  create(@Body() createTagDto: CreateTagDto) {
    return this.tagsService.create(createTagDto);
  }

  @Get()
  findAll(@Query('type') type?: TagType) {
    if (type) {
      return this.tagsService.findByType(type);
    }
    return this.tagsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tagsService.findOne(id);
  }

  @Post('companies/:companyId/tags/:tagId')
  addTagToCompany(
    @Param('companyId', ParseIntPipe) companyId: number,
    @Param('tagId', ParseIntPipe) tagId: number,
  ) {
    return this.tagsService.addTagToCompany(companyId, tagId);
  }

  @Delete('companies/:companyId/tags/:tagId')
  removeTagFromCompany(
    @Param('companyId', ParseIntPipe) companyId: number,
    @Param('tagId', ParseIntPipe) tagId: number,
  ) {
    return this.tagsService.removeTagFromCompany(companyId, tagId);
  }

  @Get('companies/:companyId')
  getCompanyTags(@Param('companyId', ParseIntPipe) companyId: number) {
    return this.tagsService.getCompanyTags(companyId);
  }
}

