# Tienda Backend Académico

Backend sencillo para una tienda de productos, clientes, pedidos e inventario básico. El proyecto está pensado como una base académica, modular y fácil de mantener, usando Express, TypeScript, Prisma y SQLite.

## Tecnologías

- Node.js
- Express
- TypeScript
- Prisma
- SQLite
- Vitest
- Supertest

## Requisitos

- Node.js 24 o superior
- npm

## Instalación

1. Instala dependencias:

```bash
npm install
```

2. Crea el archivo de entorno local:

```bash
copy .env.example .env
```

3. Genera el cliente de Prisma:

```bash
npm run prisma:generate
```

4. Aplica las migraciones:

```bash
npm run prisma:migrate
```

## Scripts

- `npm run dev`: ejecuta el servidor en modo desarrollo.
- `npm run build`: compila el proyecto TypeScript.
- `npm start`: ejecuta la versión compilada.
- `npm run prisma:generate`: genera el cliente de Prisma.
- `npm run prisma:migrate`: crea y aplica migraciones.
- `npm test`: ejecuta las pruebas básicas.
- `npm run test:watch`: ejecuta Vitest en modo observación.

## Estructura general

```text
src/
  app.ts
  server.ts
  lib/
  modules/
    clients/
    inventory/
    orders/
    products/
  routes/
  tests/
prisma/
  schema.prisma
  migrations/
```

## Módulos

- Productos: alta, listado y consulta por id.
- Clientes: alta, listado y consulta por id.
- Pedidos: creación, listado y consulta por id.
- Inventario: registro de movimientos y actualización de stock.

## Endpoints

### Health

- `GET /health`

### Productos

- `GET /products`
- `POST /products`
- `GET /products/:id`

### Clientes

- `GET /clients`
- `POST /clients`
- `GET /clients/:id`

### Pedidos

- `GET /orders`
- `POST /orders`
- `GET /orders/:id`

### Inventario

- `GET /inventory/movements`
- `POST /inventory/movements`

## Variables de entorno

El proyecto usa estas variables:

```env
DATABASE_URL="file:./dev.db"
PORT=3000
NODE_ENV=development
```

## Pruebas

Las pruebas básicas cubren:

- endpoint de salud
- creación de productos
- listado de productos
- consulta de producto por id

Ejecuta la suite con:

```bash
npm test
```

## Nota de arquitectura

La solución está organizada por dominios y separa rutas, controladores, servicios y repositorios para mantener el proyecto simple y escalable por etapas.