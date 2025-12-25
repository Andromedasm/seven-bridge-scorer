import { IsOptional, IsString, MaxLength } from 'class-validator';

export class LeaderboardQueryDto {
  @IsOptional()
  @IsString()
  @MaxLength(50)
  sessionId?: string;
}

