import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { CompaniesService } from '../companies/companies.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private companiesService: CompaniesService,
    private jwtService: JwtService,
  ) {}

  async validateCompany(email: string, password: string): Promise<any> {
    const company = await this.companiesService.findByEmail(email);
    if (!company || !company.password_hash) {
      throw new UnauthorizedException('Invalid credentials');
    }
    
    const isPasswordValid = await bcrypt.compare(
      password,
      company.password_hash,
    );
    
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }
    
    const { password_hash, ...result } = company;
    return result;
  }

  async login(company: any) {
    const payload = { email: company.email, sub: company.id };
    return {
      access_token: this.jwtService.sign(payload),
      company: {
        id: company.id,
        email: company.email,
        company_name: company.company_name,
        status: company.status,
      },
    };
  }

  async register(email: string, password: string, businessNumber: string) {
    const hashedPassword = await bcrypt.hash(password, 10);
    return this.companiesService.create({
      email,
      password_hash: hashedPassword,
      business_number: businessNumber,
    });
  }
}

