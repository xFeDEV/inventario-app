# Inventario App

Plataforma e-commerce — Módulo de inventario.

## Estructura del Proyecto

```
inventario-app/
├── backend/    # API REST (Node.js + Express + TypeScript)
├── frontend/   # Aplicación web (Angular 21 + PrimeNG)
```

## Requisitos Previos

- Node.js >= 18
- npm >= 9

## Cómo ejecutar el proyecto localmente

### Backend

Desde la carpeta `/backend`:

```bash
npm install
npx ts-node src/server.ts
```

El servidor corre en http://localhost:3000

### Frontend

Desde la carpeta `/frontend`:

```bash
npm install
npm start
```

La aplicación estará disponible en http://localhost:4200

## Endpoints de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/productos` | Lista todos los productos |
| GET | `/api/productos?categoria={cat}` | Filtra por categoría |
| GET | `/api/productos?bajoMinimo=true` | Solo productos bajo stock mínimo |
| POST | `/api/productos/:id/movimiento` | Registra entrada, salida o ajuste |
| GET | `/api/alertas` | Lista alertas de stock activas |
