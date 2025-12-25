import { ArrayMaxSize, ArrayMinSize, IsArray, IsBoolean, IsIn, IsOptional, IsInt, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class UpdateRoundResultInputDto {
  @IsInt()
  playerId!: number;

  @IsIn([1, 2, 3, 4])
  rank!: 1 | 2 | 3 | 4;
}

export class UpdateRoundDto {
  @IsOptional()
  @IsIn([1, 2, 3])
  multiplier?: 1 | 2 | 3;

  @IsOptional()
  @IsBoolean()
  isVoid?: boolean;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(4)
  @ArrayMaxSize(4)
  @ValidateNested({ each: true })
  @Type(() => UpdateRoundResultInputDto)
  results?: UpdateRoundResultInputDto[];
}

