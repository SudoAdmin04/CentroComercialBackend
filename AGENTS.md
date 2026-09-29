# AGENTS.md — backend (NestJS)

## Package manager / commands (use pnpm, not npm)
- `nest-cli.json` sets `packageManager: pnpm`; lockfile is `pnpm-lock.yaml`. Dockerfile uses `corepack + pnpm --frozen-lockfile`.
- `pnpm install` · `pnpm start:dev` (watch) · `pnpm run build` + `pnpm run start:prod` (`node dist/main`).
- `pnpm run lint` (eslint `--fix`), `pnpm run format` (prettier `src/**/*.ts`).
- Tests: jest with `rootDir: src`, `testRegex: .*\.spec\.ts$`. Single suite: `pnpm test src/local/local.service.spec.ts`. `pnpm run test:e2e` is broken — config points to `./test/jest-e2e.json` but no `test/` dir exists. Existing `*.spec.ts` are only default "should be defined" scaffolds.

## Env / boot (fails fast without these)
- `ConfigModule` + Joi in `src/app.module.ts` **requires**: `DB_NAME, DB_USERNAME, DB_PASSWORD, DB_HOST, JWT_SECRET, EMAIL_HOST, EMAIL_USER, EMAIL_PASS, EMAIL_FROM, APP_URL`. Optional with defaults: `APP_ENV (DEV|PROD, default DEV), PORT (default 3000), DB_PORT (5432), JWT_EXPIRES_IN, JWT_REFRESH_EXPIRES_IN, PASSWORD_RESET_EXPIRES_IN, ALLOWED_FOLDERS (default 'perfiles')`.
- `src/main.ts` also calls `dotenv.config()`; effective listen port is `process.env.PORT || 3001` (README says 3000, Dockerfile `EXPOSE 3001` — trust code: unset PORT → 3001).
- Global prefix is `api/v1` (`src/main.ts`), not `api` as README claims. Swagger at `/api/docs` only when `APP_ENV != 'PROD'` (bearer scheme name `access-token`).

## Database — no migrations
- `TypeOrmModule`: `autoLoadEntities: true, synchronize: true` against Postgres. Schema auto-syncs; there is no migration workflow. Needs live Postgres (compose image `pgvector/pgvector:pg18`, but compose defaults `pruebas/desarrollo/desarrollo` may not match `.env` — align `DB_*` with whichever side you use; under compose set `DB_HOST=postgres`, locally `localhost`).

## Seed is destructive
- `GET /api/v1/seed` (README's `/api/seed` is stale) calls `SeedService.executeSeed()`, which runs `TRUNCATE TABLE permisos, perfil, usuarios, pantallas, roles, locales_adjuntos, locales, plazas, contrato_locatarios, contratos RESTART IDENTITY CASCADE` then re-inserts roles/pantallas/users/plaza/locales/adjuntos/contratos/permissions from `src/seed/data/inicio.ts` (uses `PlazasService`/`LocalService`; adjunto `ruta`s are referential only, no physical files). Demo account: `visita` / `12345` (role `Visita`, read-only on all screens except Usuarios/Roles/Bitácora/Pantallas/Permisos, linked via active contratos to all seeded locales so they are visible). Run once on fresh DB only; never against shared data.

## Conventions that differ from Nest defaults
- Global `ValidationPipe`: `whitelist: true, forbidNonWhitelisted: true, transform: true`, **no** `enableImplicitConversion`. Extra DTO fields → 400; query/param numbers need explicit `@Type(() => Number)`.
- Global `AllExceptionsFilter` (`src/common/filters/all-exceptions.filter.ts`) shapes all errors as `{ message, error, statusCode }` and translates TypeORM `QueryFailedError` via `DbErrorMessages` (hides detail when `APP_ENV=PROD`).
- Auth: custom `AuthGuard` (`src/auth/guards/auth.guard.ts`) — `Bearer` JWT verified with `JWT_SECRET`, payload attached as `request['user']`. Apply via `CommonDecorators(tag, ...guards)` (`src/common/decorators/common-decorators.decorator.ts`), which also adds `ApiTags` + `ApiBearerAuth('access-token')`. Admin checks via `@ValidateAdmin()` param decorator (roles `ADMINISTRADOR`/`ADMINGOD`).
- Roles/permissions model: `Permiso` is unique on (`rolId`, `pantallaId`) — permisos are **per role**, the `usuario` column is audit only. `RolesGuard` matches `rol.descripcion` against `RolesEnum` case-insensitively. Non-admin data scoping comes from token `locales` (built at login from the user's `contratos`), so a non-admin user only sees locales linked to them via `contrato_locatarios`. The demo `VISITA` role is allowed in `@Roles` on locales/plazas/catalogos only (tickets/calendario/notificaciones use bare `AuthGuard`); everything else is admin-only.
- Passwords/biometrics: use `src/common/helpers/crypto.helper.ts` (`@node-rs/bcrypt`, cost 12) — do **not** switch to `bcrypt`/`bcryptjs`.
- Uploads/static: `ServeStaticModule` serves `./uploads` at `/uploads`; allowed subfolders gated by `ALLOWED_FOLDERS`. `src/uploads/uploads.controller.ts` is currently **fully commented out** (no active upload endpoint); file cleanup on failure lives in `src/interceptors/file.interceptor.ts` (`CleanupFilesInterceptor`).
- Mail templates `src/mail/templates/*.hbs` are shipped to `dist` via `nest-cli.json` assets (`**/*.hbs`, `watchAssets`) — keep that config if moving templates.
- Realtime/background: `socket.io` gateway (`src/chat/` + `src/common/sockets/`), `EventEmitterModule` with `delimiter: '.'`, `wildcard: true`, and `@nestjs/schedule` (`src/job/`, `src/calendario/`). Emit/listen with dotted event names.

## Layout
- Feature modules flat under `src/<domain>/` (`auth, usuario, roles, pantallas, permisos, plazas, local, ticket, catalogos, contrato, almacen, almacen-orden, mantenimientos, calendario, chat, notificaciones, job, bitacora-accesos, seed, mail, uploads`). Shared: `src/common/` (decorators, dtos, filters, helpers, sockets), `src/interceptors/`.
- Lint: `typescript-eslint` `recommendedTypeChecked` with `projectService`; `@typescript-eslint/no-explicit-any` off, `no-floating-promises`/`no-unsafe-argument` warn; prettier `singleQuote, trailingComma: all, endOfLine: auto`.
