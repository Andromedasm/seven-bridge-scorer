import { Module } from '@nestjs/common';
import { RoundsController } from './rounds.controller';
import { RoundsService } from './rounds.service';
import { RoundsRepository } from './rounds.repository';
import { PlayersModule } from '../players/players.module';
import { SessionsModule } from '../sessions/sessions.module';

@Module({
  imports: [PlayersModule, SessionsModule],
  controllers: [RoundsController],
  providers: [RoundsService, RoundsRepository]
})
export class RoundsModule {}

