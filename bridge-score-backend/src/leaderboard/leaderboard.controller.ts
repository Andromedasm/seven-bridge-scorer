import { Controller, Get } from '@nestjs/common';
import { LeaderboardService } from './leaderboard.service';

@Controller('leaderboard')
export class LeaderboardController {
  constructor(private readonly svc: LeaderboardService) {}

  @Get('today')
  today() {
    return { mode: 'today', entries: this.svc.getTodayLeaderboard() };
  }

  @Get('all')
  all() {
    return { mode: 'all', entries: this.svc.getAllTimeLeaderboard() };
  }
}

