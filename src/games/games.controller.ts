import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  Query,
  Param,
  Patch,
  Delete,
  ParseIntPipe,
} from "@nestjs/common";
import { GamesService } from "./games.service";
import { CreateGameDto } from "./dto/create-game.dto";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { QueryGamesDto } from "./dto/query-games.dto";
import { UpdateGameDto } from "./dto/update-game.dto";

@UseGuards(JwtAuthGuard)
@Controller("games")
export class GamesController {
  constructor(private gamesService: GamesService) {}

  @Post()
  async create(@Body() dto: CreateGameDto) {
    return this.gamesService.create(dto);
  }

  @Get("search")
  async search(@Query("title") title: string) {
    return this.gamesService.searchByTitle(title);
  }

  @Get()
  async findAll(@Query() query: QueryGamesDto) {
    return this.gamesService.findAll(query);
  }

  @Patch(":id")
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: UpdateGameDto
  ) {
    return this.gamesService.update(id, dto);
  }

  @Delete(":id")
  async delete(@Param("id", ParseIntPipe) id: number) {
    return this.gamesService.remove(id);
  }
}
