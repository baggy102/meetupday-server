import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { CompaniesService } from './companies.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateCompanyDto, UpdateCompanyDto } from './dto/company.dto';
import { GetUser } from '../common/decorators/get-user.decorator';

@Controller('companies')
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) {}

  @Post()
  create(@Body() createCompanyDto: CreateCompanyDto) {
    return this.companiesService.create(createCompanyDto);
  }

  @Get()
  findAll() {
    return this.companiesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.companiesService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCompanyDto: UpdateCompanyDto,
    @GetUser() user: any,
  ) {
    // Only allow company to update their own data
    if (user.id !== id) {
      throw new Error('Unauthorized');
    }
    return this.companiesService.update(id, updateCompanyDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @GetUser() user: any) {
    if (user.id !== id) {
      throw new Error('Unauthorized');
    }
    return this.companiesService.remove(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/profile')
  createProfile(
    @Param('id', ParseIntPipe) id: number,
    @Body() profileData: any,
    @GetUser() user: any,
  ) {
    if (user.id !== id) {
      throw new Error('Unauthorized');
    }
    return this.companiesService.createProfile(id, profileData);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/profile')
  updateProfile(
    @Param('id', ParseIntPipe) id: number,
    @Body() profileData: any,
    @GetUser() user: any,
  ) {
    if (user.id !== id) {
      throw new Error('Unauthorized');
    }
    return this.companiesService.updateProfile(id, profileData);
  }
}

