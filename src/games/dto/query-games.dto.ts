import {
  IsOptional,
  IsString,
  IsBooleanString,
  IsIn,
  IsInt,
  Min,
  Max,
} from "class-validator";
import { Type } from "class-transformer";

export class QueryGamesDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  platform?: string;

  @IsOptional()
  @IsString()
  genre?: string;

  @IsOptional()
  @IsIn(["true", "false"])
  editors_choice?: string;

  @IsOptional()
  @IsString()
  sort?: string; // e.g. score:asc or score:desc

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 20;
}
