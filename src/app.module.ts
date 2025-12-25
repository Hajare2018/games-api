import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthModule } from "./auth/auth.module";
import { UsersModule } from "./users/users.module";
import { GamesModule } from "./games/games.module";
import { DataSource } from "typeorm";
import { join } from "path";

import * as dotenv from "dotenv";
dotenv.config();

console.log("🔥 ACTUAL DB USER USED BY APP:", process.env.DB_USERNAME);
console.log("🔥 RAW ENV OBJECT:", {
  DB_HOST: process.env.DB_HOST,
  DB_USERNAME: process.env.DB_USERNAME,
  DB_PASSWORD: process.env.DB_PASSWORD,
});

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      useFactory: () => {
        const isCompiled = __filename.endsWith(".js");
        return {
          type: "postgres",
          host: process.env.DB_HOST || "localhost",
          port: Number(process.env.DB_PORT) || 5432,
          username: process.env.DB_USERNAME || "postgres",
          password: process.env.DB_PASSWORD || "password",
          database: process.env.DB_NAME || "gamesdb",
          entities: [
            isCompiled
              ? join(__dirname, "**", "*.entity.js")
              : join(__dirname, "**", "*.entity.ts"),
          ],
          migrations: [
            isCompiled
              ? join(__dirname, "migrations", "*.js")
              : join(__dirname, "..", "migrations", "*.ts"),
          ],
          synchronize: false,
          logging: false,
        };
      },
    }),
    AuthModule,
    UsersModule,
    GamesModule,
  ],
})
export class AppModule {}
