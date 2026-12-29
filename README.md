# Talentum CRM

Sistema web de gestión de reclutamiento y selección
desarrollado para Talentum Peru.

## Tecnologías principales

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

### Backend
- NestJS
- TypeScript
- Prisma ORM
- API REST

### Base de datos
- PostgreSQL
- JSONB

### Procesamiento
- BullMQ
- Redis

### Almacenamiento
- Cloudflare R2

### Infraestructura
- Vercel
- Render
- Docker

## Estructura del proyecto

- apps/web: aplicación frontend.
- apps/api: servidor backend.
- apps/worker: procesamiento en segundo plano.
- packages/shared: recursos compartidos.
- packages/database: configuración de base de datos.
- packages/config: configuraciones compartidas.

## Instalación

```bash
pnpm install