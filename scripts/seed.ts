/**
 * Streaming CSV seed script.
 * Usage: npm run seed -- --path=data/games.csv
 */
import * as dotenv from "dotenv";
dotenv.config();
import { AppDataSource } from "../src/database/data-source";
import * as fs from "fs";
import * as path from "path";
import * as csv from "fast-csv";
import { Game } from "../src/games/game.entity";

async function run() {
  const csvPath =
    process.argv
      .slice(2)
      .find((a) => a.startsWith("--path="))
      ?.split("=")[1] ||
    process.env.CSV_PATH ||
    path.join(process.cwd(), "data", "games.csv");

  if (!fs.existsSync(csvPath)) {
    console.error("CSV file not found:", csvPath);
    process.exit(1);
  }

  await AppDataSource.initialize();
  // Ensure migrations have been applied before seeding
  try {
    await AppDataSource.runMigrations();
  } catch (err) {
    // it's okay if there are no pending migrations
  }
  const repo = AppDataSource.getRepository(Game);

  const stream = fs.createReadStream(csvPath);
  const parser = csv.parse({ headers: true, trim: true });

  const batchSize = 500;
  let batch: any[] = [];
  let inserted = 0;
  let skipped = 0;
  let invalid = 0;

  const insertBatch = async () => {
    if (!batch.length) return;
    try {
      await repo
        .createQueryBuilder()
        .insert()
        .into(Game)
        .values(batch)
        .orIgnore()
        .execute();
      inserted += batch.length;
    } catch (err) {
      console.error("Insert batch error", err);
    }
    batch = [];
  };

  parser
    .on("error", (error) => console.error(error))
    .on("data", async (row: any) => {
      try {
        const title = (row.title || row.Title || row.name || "").trim();
        const platform = (row.platform || row.Platform || "").trim();
        const scoreRaw = (row.score || row.Score || "").trim();
        const genre = (row.genre || row.Genre || "").trim();
        const editorsRaw = (
          row.editors_choice ||
          row.editors_choice ||
          row.EditorsChoice ||
          row.editors ||
          ""
        )
          .toString()
          .trim();

        if (!title || !platform) {
          invalid++;
          return;
        }

        const score = parseInt(scoreRaw, 10);
        if (Number.isNaN(score)) {
          invalid++;
          return;
        }

        const ec = ["1", "true", "y", "yes"].includes(editorsRaw.toLowerCase())
          ? true
          : false;

        batch.push({ title, platform, score, genre, editors_choice: ec });

        if (batch.length >= batchSize) {
          parser.pause();
          await insertBatch();
          parser.resume();
        }
      } catch (err) {
        invalid++;
      }
    })
    .on("end", async (rowCount: number) => {
      await insertBatch();
      console.log(
        `Finished. Inserted ~${inserted}, skipped: ${skipped}, invalid: ${invalid}, rows processed: ${rowCount}`
      );
      await AppDataSource.destroy();
      process.exit(0);
    });

  stream.pipe(parser);
}

run().catch((err) => {
  console.error("Seed failed", err);
  process.exit(1);
});
