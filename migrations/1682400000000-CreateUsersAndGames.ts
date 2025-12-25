import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateUsersAndGames1682400000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Users table (Postgres)
    await queryRunner.query(
      `CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) NOT NULL,
        password VARCHAR(255) NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      );`
    );

    await queryRunner.query(
      `CREATE UNIQUE INDEX IF NOT EXISTS "IDX_USERS_EMAIL" ON users (email);`
    );

    // Games table (Postgres)
    await queryRunner.query(
      `CREATE TABLE IF NOT EXISTS games (
        id SERIAL PRIMARY KEY,
        title VARCHAR(500) NOT NULL,
        platform VARCHAR(100) NOT NULL,
        score INT NOT NULL,
        genre VARCHAR(100) NOT NULL,
        editors_choice boolean NOT NULL DEFAULT false,
        "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      );`
    );

    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_GAMES_TITLE" ON games (title);`
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_GAMES_PLATFORM" ON games (platform);`
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_GAMES_GENRE" ON games (genre);`
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_GAMES_SCORE" ON games (score);`
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_GAMES_EDITORS_CHOICE" ON games (editors_choice);`
    );

    await queryRunner.query(
      `CREATE UNIQUE INDEX IF NOT EXISTS "UQ_GAMES_TITLE_PLATFORM" ON games (title, platform);`
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("DROP TABLE IF EXISTS games;");
    await queryRunner.query("DROP TABLE IF EXISTS users;");
  }
}
