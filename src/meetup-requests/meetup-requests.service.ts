import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MeetupRequest, MeetupRequestStatus } from '../entities/meetup-request.entity';
import { MeetupDate, MeetupDateType } from '../entities/meetup-date.entity';
import { CreateMeetupRequestDto, UpdateMeetupRequestDto } from './dto/meetup-request.dto';

@Injectable()
export class MeetupRequestsService {
  constructor(
    @InjectRepository(MeetupRequest)
    private meetupRequestRepository: Repository<MeetupRequest>,
    @InjectRepository(MeetupDate)
    private meetupDateRepository: Repository<MeetupDate>,
  ) {}

  async create(
    requesterCompanyId: number,
    createMeetupRequestDto: CreateMeetupRequestDto,
  ): Promise<MeetupRequest> {
    const meetupRequest = this.meetupRequestRepository.create({
      ...createMeetupRequestDto,
      requester_company_id: requesterCompanyId,
    });

    const savedRequest = await this.meetupRequestRepository.save(meetupRequest);

    // Create meetup dates
    if (createMeetupRequestDto.dates && createMeetupRequestDto.dates.length > 0) {
      const meetupDates = createMeetupRequestDto.dates.map((date) =>
        this.meetupDateRepository.create({
          meetup_request_id: savedRequest.id,
          start_at: date.start_at,
          end_at: date.end_at,
          type: date.type || MeetupDateType.CANDIDATE,
          priority: date.priority,
        }),
      );
      await this.meetupDateRepository.save(meetupDates);
    }

    return this.meetupRequestRepository.findOne({
      where: { id: savedRequest.id },
      relations: ['requesterCompany', 'receiverCompany', 'meetupDates'],
    });
  }

  async findAll(): Promise<MeetupRequest[]> {
    return this.meetupRequestRepository.find({
      relations: ['requesterCompany', 'receiverCompany', 'meetupDates'],
    });
  }

  async findOne(id: number): Promise<MeetupRequest> {
    const request = await this.meetupRequestRepository.findOne({
      where: { id },
      relations: ['requesterCompany', 'receiverCompany', 'meetupDates'],
    });

    if (!request) {
      throw new NotFoundException(`Meetup request with ID ${id} not found`);
    }

    return request;
  }

  async findByCompany(companyId: number): Promise<MeetupRequest[]> {
    return this.meetupRequestRepository.find({
      where: [
        { requester_company_id: companyId },
        { receiver_company_id: companyId },
      ],
      relations: ['requesterCompany', 'receiverCompany', 'meetupDates'],
    });
  }

  async update(
    id: number,
    companyId: number,
    updateMeetupRequestDto: UpdateMeetupRequestDto,
  ): Promise<MeetupRequest> {
    const request = await this.findOne(id);

    // Only requester or receiver can update
    if (
      request.requester_company_id !== companyId &&
      request.receiver_company_id !== companyId
    ) {
      throw new ForbiddenException('Not authorized to update this request');
    }

    Object.assign(request, updateMeetupRequestDto);
    return this.meetupRequestRepository.save(request);
  }

  async accept(id: number, companyId: number): Promise<MeetupRequest> {
    const request = await this.findOne(id);

    if (request.receiver_company_id !== companyId) {
      throw new ForbiddenException('Only receiver can accept the request');
    }

    request.status = MeetupRequestStatus.ACCEPTED;
    return this.meetupRequestRepository.save(request);
  }

  async reject(id: number, companyId: number): Promise<MeetupRequest> {
    const request = await this.findOne(id);

    if (request.receiver_company_id !== companyId) {
      throw new ForbiddenException('Only receiver can reject the request');
    }

    request.status = MeetupRequestStatus.REJECTED;
    return this.meetupRequestRepository.save(request);
  }

  async cancel(id: number, companyId: number): Promise<MeetupRequest> {
    const request = await this.findOne(id);

    if (request.requester_company_id !== companyId) {
      throw new ForbiddenException('Only requester can cancel the request');
    }

    request.status = MeetupRequestStatus.CANCELED;
    return this.meetupRequestRepository.save(request);
  }
}

