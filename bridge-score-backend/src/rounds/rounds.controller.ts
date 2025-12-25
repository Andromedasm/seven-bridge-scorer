import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { PaginationDto } from '../common/dto/pagination.dto';
import { CreateRoundDto } from './dto/create-round.dto';
import { UpdateRoundDto } from './dto/update-round.dto';
import { RoundsService } from './rounds.service';

@Controller('rounds')
export class RoundsController {
  constructor(private readonly svc: RoundsService) {}

  @Get()
  list(@Query() pag: PaginationDto, @Query('sessionId') sessionId?: string) {
    return this.svc.list({
      page: pag.page ?? 1,
      pageSize: pag.pageSize ?? 20,
      sessionId: sessionId ? Number(sessionId) : undefined
    });
  }

  @Get(':id')
  get(@Param('id', ParseIntPipe) id: number) {
    return this.svc.getById(id);
  }

  @Post()
  create(@Body() dto: CreateRoundDto) {
    return this.svc.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateRoundDto) {
    return this.svc.update(id, dto);
  }
}

