import {
  Injectable,
  NotFoundException,
  ConflictException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Game } from "./game.entity";
import { CreateGameDto } from "./dto/create-game.dto";
import { UpdateGameDto } from "./dto/update-game.dto";
import { QueryGamesDto } from "./dto/query-games.dto";

@Injectable()
export class GamesService {
  constructor(@InjectRepository(Game) private repo: Repository<Game>) {}

  async create(dto: CreateGameDto) {
    try {
      const game = this.repo.create(dto as any);
      return await this.repo.save(game);
    } catch (err) {
      // Duplicate key
      if (err?.code === "ER_DUP_ENTRY" || err?.errno === 1062) {
        throw new ConflictException("Game already exists");
      }
      throw err;
    }
  }

  async findById(id: number) {
    return this.repo.findOne({ where: { id } });
  }

  async searchByTitle(title: string, limit = 20) {
    return this.repo
      .createQueryBuilder("g")
      .where("g.title LIKE :title", { title: `%${title}%` })
      .limit(limit)
      .getMany();
  }

  async findAll(query: QueryGamesDto) {
    const qb = this.repo.createQueryBuilder("g");

    if (query.platform)
      qb.andWhere("g.platform = :platform", { platform: query.platform });
    if (query.genre) qb.andWhere("g.genre = :genre", { genre: query.genre });
    if (query.editors_choice)
      qb.andWhere("g.editors_choice = :ec", {
        ec: query.editors_choice === "true",
      });
    if (query.title)
      qb.andWhere("g.title LIKE :title", { title: `%${query.title}%` });

    if (query.sort) {
      const [field, dir] = query.sort.split(":");
      if (["score"].includes(field) && ["asc", "desc"].includes(dir))
        qb.orderBy(`g.${field}`, dir.toUpperCase() as "ASC" | "DESC");
    }

    const page = query.page || 1;
    const limit = Math.min(query.limit || 20, 100);
    qb.skip((page - 1) * limit).take(limit);

    const [items, total] = await qb.getManyAndCount();
    return { items, total, page, limit };
  }

  async update(id: number, dto: UpdateGameDto) {
    const game = await this.findById(id);
    if (!game) throw new NotFoundException("Game not found");
    Object.assign(game, dto);
    return this.repo.save(game);
  }

  async remove(id: number) {
    const game = await this.findById(id);
    if (!game) throw new NotFoundException("Game not found");
    await this.repo.delete(id);
    return { deleted: true };
  }
}
