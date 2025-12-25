import {
  IsString,
  IsOptional,
  IsInt,
  Min,
  Max,
  IsBoolean,
  IsIn,
} from "class-validator";

export class CreateGameDto {
  @IsString()
  title: string;

  @IsString()
  platform: string;

  @IsInt()
  @Min(0)
  @Max(100)
  score: number;

  @IsString()
  genre: string;

  @IsBoolean()
  editors_choice: boolean;
}
