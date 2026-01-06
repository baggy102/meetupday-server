import { IsInt, IsString, IsOptional, IsEnum, IsArray, ValidateNested, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';
import { MeetupRequestStatus } from '../../entities/meetup-request.entity';
import { MeetupDateType } from '../../entities/meetup-date.entity';

class MeetupDateDto {
  @IsDateString()
  start_at: string;

  @IsDateString()
  end_at: string;

  @IsEnum(MeetupDateType)
  @IsOptional()
  type?: MeetupDateType;

  @IsInt()
  @IsOptional()
  priority?: number;
}

export class CreateMeetupRequestDto {
  @IsInt()
  receiver_company_id: number;

  @IsString()
  @IsOptional()
  message?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => MeetupDateDto)
  @IsOptional()
  dates?: MeetupDateDto[];
}

export class UpdateMeetupRequestDto {
  @IsEnum(MeetupRequestStatus)
  @IsOptional()
  status?: MeetupRequestStatus;

  @IsString()
  @IsOptional()
  message?: string;
}

