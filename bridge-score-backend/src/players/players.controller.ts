import { Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, Body } from '@nestjs/common';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';
import { PlayersService } from './players.service';

@Controller('players')
export class PlayersController {
  constructor(private readonly svc: PlayersService) {}

  @Get()
  list(@Query('includeInactive') includeInactive?: string) {
    const inc = includeInactive === '1' || includeInactive === 'true';
    return { players: this.svc.list(inc) };
  }

  @Post()
  create(@Body() dto: CreatePlayerDto) {
    return { player: this.svc.create(dto.name) };
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePlayerDto) {
    return { player: this.svc.update(id, dto) };
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return { player: this.svc.remove(id) };
  }
}

