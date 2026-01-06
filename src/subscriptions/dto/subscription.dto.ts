import { IsInt, IsEnum, IsDateString, IsOptional } from 'class-validator';
import { SubscriptionPlan, SubscriptionStatus } from '../../entities/subscription.entity';

export class CreateSubscriptionDto {
  @IsInt()
  company_id: number;

  @IsEnum(SubscriptionPlan)
  plan: SubscriptionPlan;

  @IsDateString()
  start_date: string;

  @IsDateString()
  @IsOptional()
  end_date?: string;

  @IsEnum(SubscriptionStatus)
  @IsOptional()
  status?: SubscriptionStatus;
}

