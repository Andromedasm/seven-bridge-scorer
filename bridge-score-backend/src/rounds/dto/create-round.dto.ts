import { ArrayMaxSize, ArrayMinSize, IsArray, IsIn, IsInt, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class CreateRoundResultInputDto {
  @IsInt()
  playerId!: number;

  @IsIn([1, 2, 3, 4])
  rank!: 1 | 2 | 3 | 4;
}

export class CreateRoundDto {
  @IsIn([1, 2, 3])
  multiplier!: 1 | 2 | 3;

  @IsArray()
  @ArrayMinSize(4)
  @ArrayMaxSize(4)
  @ValidateNested({ each: true })
  @Type(() => CreateRoundResultInputDto)
  results!: CreateRoundResultInputDto[];
}

