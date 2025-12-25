import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CreateSessionDto } from './dto/create-session.dto';
import { UpdateSessionDto } from './dto/update-session.dto';
import { SessionsService } from './sessions.service';

@Controller('sessions')
export class SessionsController {
  constructor(private readonly svc: SessionsService) {}

  @Get()
  list() {
    return { sessions: this.svc.list() };
  }

  @Get('active')
  active() {
    return { session: this.svc.getActiveOrThrow() };
  }

  @Post()
  create(@Body() dto: CreateSessionDto) {
    return { session: this.svc.create(dto.name) };
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateSessionDto) {
    return { session: this.svc.update(id, dto) };
  }
}

