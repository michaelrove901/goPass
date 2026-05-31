# Prueba Tecnica GoPass

Aplicacion full stack para gestion de tareas por proyectos construida con React 18, Node.js, Express y PostgreSQL. La solucion esta alineada con la prueba tecnica y prioriza arquitectura limpia, mantenibilidad, seguridad basica y claridad para la entrevista.

## Checklist cubierto

- Repositorio listo para publicarse en GitHub o GitLab
- README con instrucciones de ejecucion
- Arquitectura por capas y separacion de responsabilidades
- Principios de Clean Code y diseno mantenible
- Seguridad basica con Helmet, CORS, validaciones y rate limiting
- PostgreSQL como motor relacional
- Pruebas unitarias en backend para servicios y validaciones
- Documentacion suficiente para explicar la solucion en entrevista

## Arquitectura

- `frontend/`: SPA en React 18 con Vite
- `backend/`: API REST en Node.js + Express organizada por capas
- `database/`: scripts SQL para esquema, indices y datos semilla
- `docs/`: decisiones de arquitectura

## Requisitos

- Node.js 20 o superior
- Docker Desktop recomendado para la base local
- PostgreSQL cliente opcional si quieres conectarte con `psql`

## Variables de entorno

1. Copia `backend/.env.example` a `backend/.env`
2. Copia `frontend/.env.example` a `frontend/.env`

## Base de datos local

Levanta PostgreSQL con Docker:

```bash
docker compose up -d postgres
```

La base local queda expuesta con estas credenciales para la demo:

- Host: `127.0.0.1`
- Puerto: `5433`
- Base de datos: `gopass_db`
- Usuario: `gopass`
- Password: `1234`

Los scripts de `database/scripts/` se ejecutan automaticamente al crear el contenedor por primera vez mediante `/docker-entrypoint-initdb.d`.

Si quieres reinicializar la base desde cero:

```bash
docker compose down -v
docker compose up -d postgres
```

Importante: los scripts automaticos solo se ejecutan cuando el volumen de datos esta vacio.

## Backend

Instalacion y arranque:

```bash
cd backend
npm install
npm run dev
```

Pruebas unitarias:

```bash
cd backend
npm test
```

API base:

```text
http://localhost:4000/api
```

## Frontend

Instalacion y arranque:

```bash
cd frontend
npm install
npm run dev
```

Build de produccion:

```bash
cd frontend
npm run build
```

Aplicacion web:

```text
http://localhost:5173
```

## Endpoints principales

- `GET /api/health`
- `GET /api/projects`
- `POST /api/projects`
- `GET /api/tasks`
- `POST /api/tasks`
- `PATCH /api/tasks/:id`

## Seguridad aplicada

- `helmet` para cabeceras HTTP seguras
- `cors` restringido por variable de entorno
- `express-rate-limit` para limitar abuso basico
- `express.json` con limite de payload
- Validacion de entradas con `zod`
- Variables sensibles fuera del codigo fuente
