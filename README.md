<p align="center"> <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a> </p> 
# API Backend

Backend desarrollado con NestJS y TypeScript.

## Requisitos

- Node.js 18 o superior
- pnpm 11 o superior
- PostgreSQL

## Instalación

Clonar el repositorio:

```bash
```

Instalar dependencias:

```bash
pnpm install
```

## Configuración

Crear el archivo `.env` con las variables de entorno necesarias para la conexión a la base de datos y demás configuraciones del proyecto.

Ejemplo:

```env
PORT= 3000

DB_NAME=auratest
DB_USERNAME=desarrollo
DB_PASSWORD=desarrollo
DB_HOST=localhost
DB_PORT=5432

JWT_SECRET=MiClaveSecretaSuperSeguraParaPruebasNest123!
JWT_EXPIRES_IN=24h
JWT_REFRESH_EXPIRES_IN=7d
PASSWORD_RESET_EXPIRES_IN=1h

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=alerta.sql@ticsa.mx
EMAIL_PASS=letooykqwpcqkkrx
EMAIL_FROM=alerta.sql@ticsa.mx
APP_URL=http://localhost:4200
```

## Ejecución del proyecto

### Modo desarrollo

```bash
pnpm start:dev
```

### Modo producción

```bash
pnpm run build
pnpm run start:prod
```

## Inicialización de datos (Seed)

Una vez que la aplicación esté ejecutándose correctamente, es necesario cargar los datos iniciales de la base de datos mediante el endpoint de seed.

Ejecutar:

```http
GET http://localhost:3000/api/seed
```

O mediante curl:

```bash
curl -X 'GET' \
  'http://localhost:3000/api/seed' \
  -H 'accept: */*'
```

Este proceso creará los registros necesarios para el funcionamiento inicial del sistema, incluyendo:

- **Rol** (administrador, usuario, etc.)
- **Usuario** iniciales con sus perfiles
- **Pantalla** y menús del sistema
- **Permiso** por rol y pantalla

> Nota: El endpoint de seed debe ejecutarse únicamente la primera vez o cuando se requiera regenerar la información base del sistema.

## Ejecución con Docker

### Requisitos

- Docker
- Docker Compose (opcional, para base de datos)

### Imagen Docker (NestJS)

La imagen está basada en **Node.js 22 Alpine** (`node:22-alpine`) y utiliza un **multi-stage build** para optimizar el tamaño final:

- **Stage 1 (build)**: Instala todas las dependencias (incluyendo devDependencies) y compila el proyecto TypeScript
- **Stage 2 (production)**: Copia solo `dist/` y `node_modules` de producción, resultando en una imagen ligera (~150MB)

El `Dockerfile` expone el puerto `3000` y usa `node dist/main` como comando de inicio.

### Construir la imagen

```bash
docker build -t pruebas-nest .
```

### Ejecutar el contenedor

```bash
docker run -d --name pruebas-nest -p 3000:3000 --env-file .env -e DB_HOST=host.docker.internal pruebas-nest
```

### Docker Compose (base de datos + aplicación)

Crear un archivo `docker-compose.yml` en la raíz del proyecto:

```yaml
services:
  postgres:
    image: pgvector/pgvector:pg18
    container_name: postgres
    restart: always
    environment:
      POSTGRES_DB: pruebas
      POSTGRES_USER: desarrollo
      POSTGRES_PASSWORD: desarrollo
    ports:
      - '5432:5432'
    volumes:
      - pgdata:/var/lib/postgresql/data

  app:
    image: pruebas-nest
    container_name: pruebas-nest
    restart: always
    env_file: .env
    ports:
      - '3000:3000'
    depends_on:
      - postgres
volumes:
  pgdata:
```

Luego levantar ambos servicios:

```bash
docker compose up -d
```

> Nota: Asegúrate de que en el `.env` la variable `DB_HOST` apunte al nombre del servicio (`postgres`) en lugar de `localhost` cuando uses Docker Compose.
> Ejemplo:

```env
PORT= 3000

DB_NAME=auratest
DB_USERNAME=desarrollo
DB_PASSWORD=desarrollo
DB_HOST=postgres
DB_PORT=5432

JWT_SECRET=MiClaveSecretaSuperSeguraParaPruebasNest123!
JWT_EXPIRES_IN=24h
JWT_REFRESH_EXPIRES_IN=7d
PASSWORD_RESET_EXPIRES_IN=1h

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=alerta.sql@ticsa.mx
EMAIL_PASS=letooykqwpcqkkrx
EMAIL_FROM=alerta.sql@ticsa.mx
APP_URL=http://localhost:4200
```

## Scripts disponibles

```bash
# Compilar proyecto
pnpm run build

# Ejecutar en desarrollo
pnpm run start

# Ejecutar con recarga automática
pnpm run start:dev

# Ejecutar en modo debug
pnpm run start:debug

# Ejecutar compilado
pnpm run start:prod

# Formatear código
pnpm run format

# Linter
pnpm run lint

# Pruebas unitarias
pnpm run test

# Pruebas e2e
pnpm run test:e2e

# Cobertura de pruebas
pnpm run test:cov
```

## Estructura del proyecto

```text
src/
├── modules/
├── common/
├── config/
├── database/
├── main.ts
```

## Tecnologías utilizadas

- NestJS
- TypeScript
- PostgreSQL
- TypeORM

## Licencia

Proyecto de uso interno.
