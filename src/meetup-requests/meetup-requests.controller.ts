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
import { MeetupRequestsService } from './meetup-requests.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { GetUser } from '../common/decorators/get-user.decorator';
import { CreateMeetupRequestDto, UpdateMeetupRequestDto } from './dto/meetup-request.dto';

@Controller('meetup-requests')
export class MeetupRequestsController {
  constructor(private readonly meetupRequestsService: MeetupRequestsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(
    @Body() createMeetupRequestDto: CreateMeetupRequestDto,
    @GetUser() user: any,
  ) {
    return this.meetupRequestsService.create(user.id, createMeetupRequestDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  findAll(@GetUser() user: any) {
    return this.meetupRequestsService.findByCompany(user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.meetupRequestsService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMeetupRequestDto: UpdateMeetupRequestDto,
    @GetUser() user: any,
  ) {
    return this.meetupRequestsService.update(id, user.id, updateMeetupRequestDto);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/accept')
  accept(@Param('id', ParseIntPipe) id: number, @GetUser() user: any) {
    return this.meetupRequestsService.accept(id, user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/reject')
  reject(@Param('id', ParseIntPipe) id: number, @GetUser() user: any) {
    return this.meetupRequestsService.reject(id, user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/cancel')
  cancel(@Param('id', ParseIntPipe) id: number, @GetUser() user: any) {
    return this.meetupRequestsService.cancel(id, user.id);
  }
}

