# Games API (NestJS)

This repository contains a production-ready NestJS backend for managing a games catalog.

Key features:

- NestJS + TypeORM + PostgreSQL
- JWT Authentication (signup & login)
- Validation with class-validator
- Streaming CSV seed script (placeholder)
- Swagger docs

Setup

1. Copy `.env.example` to `.env` and fill values
2. Install dependencies: `npm ci`
3. Run dev server: `npm run start:dev`

Next steps

- Implement Game entity, migrations and CSV import
- Add tests and Postman collection

CSV import

- Place CSV at `games.csv` or pass `--path=path/to/file` to `npm run seed`.
- The importer accepts `title`, `platform`, `score`, `genre`, `editors_choice` columns.


Seeding & migrations

- Run `npm run migration:run` to apply migrations prior to seeding in non-dev environments.
- Run `npm run seed` import CSV data. The seeder runs migrations automatically if needed.


