import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Company } from '../entities/company.entity';
import { CompanyProfile } from '../entities/company-profile.entity';
import { CreateCompanyDto, UpdateCompanyDto } from './dto/company.dto';

@Injectable()
export class CompaniesService {
  constructor(
    @InjectRepository(Company)
    private companyRepository: Repository<Company>,
    @InjectRepository(CompanyProfile)
    private companyProfileRepository: Repository<CompanyProfile>,
  ) {}

  async create(createCompanyDto: CreateCompanyDto): Promise<Company> {
    const existingCompany = await this.companyRepository.findOne({
      where: [{ email: createCompanyDto.email }, { business_number: createCompanyDto.business_number }],
    });

    if (existingCompany) {
      throw new ConflictException('Company with this email or business number already exists');
    }

    const company = this.companyRepository.create(createCompanyDto);
    return this.companyRepository.save(company);
  }

  async findAll(): Promise<Company[]> {
    return this.companyRepository.find({
      relations: ['profile', 'companyTags', 'companyTags.tag'],
    });
  }

  async findOne(id: number): Promise<Company> {
    const company = await this.companyRepository.findOne({
      where: { id },
      relations: ['profile', 'companyTags', 'companyTags.tag'],
    });

    if (!company) {
      throw new NotFoundException(`Company with ID ${id} not found`);
    }

    return company;
  }

  async findByEmail(email: string): Promise<Company> {
    return this.companyRepository.findOne({
      where: { email },
      relations: ['profile'],
    });
  }

  async update(id: number, updateCompanyDto: UpdateCompanyDto): Promise<Company> {
    const company = await this.findOne(id);
    Object.assign(company, updateCompanyDto);
    return this.companyRepository.save(company);
  }

  async remove(id: number): Promise<void> {
    const company = await this.findOne(id);
    await this.companyRepository.remove(company);
  }

  async createProfile(companyId: number, profileData: Partial<CompanyProfile>): Promise<CompanyProfile> {
    const company = await this.findOne(companyId);
    const profile = this.companyProfileRepository.create({
      ...profileData,
      company_id: companyId,
    });
    return this.companyProfileRepository.save(profile);
  }

  async updateProfile(companyId: number, profileData: Partial<CompanyProfile>): Promise<CompanyProfile> {
    const company = await this.findOne(companyId);
    let profile = await this.companyProfileRepository.findOne({
      where: { company_id: companyId },
    });

    if (!profile) {
      profile = this.companyProfileRepository.create({
        ...profileData,
        company_id: companyId,
      });
    } else {
      Object.assign(profile, profileData);
    }

    return this.companyProfileRepository.save(profile);
  }
}

