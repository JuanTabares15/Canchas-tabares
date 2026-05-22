# Canchas Tabares

Sistema web para **alquilar canchas de fútbol sintéticas**: catálogo, disponibilidad por fecha/hora y reservas con confirmación y cancelación.

## Stack (por qué esta elección)

| Tecnología | Rol |
|------------|-----|
| **Next.js 15** | Frontend + API en un solo proyecto; despliegue simple (Vercel o Node) |
| **TypeScript** | Menos errores en reservas, precios y horarios |
| **Prisma + SQLite** | Base de datos sin servidor externo; ideal para demo y desarrollo local |
| **Tailwind CSS** | UI rápida y responsive |

## Funcionalidades

- Listado de canchas (precio/hora, capacidad, superficie, ubicación)
- Consulta de **disponibilidad** por día (8:00–22:00)
- **Reserva** con validación de solapamiento
- **Cancelación** de reservas confirmadas
- Vista **Mis reservas**

## Requisitos

- Node.js 18+
- npm

## Instalación

```bash
npm install
npm run db:push
npm run db:seed
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/canchas` | Lista canchas activas |
| GET | `/api/canchas/:id` | Detalle de una cancha |
| GET | `/api/canchas/:id/disponibilidad?fecha=YYYY-MM-DD` | Horas libres |
| POST | `/api/reservas` | Crear reserva |
| GET | `/api/reservas` | Listar reservas |
| PATCH | `/api/reservas/:id/cancelar` | Cancelar reserva |

### Ejemplo crear reserva

```json
POST /api/reservas
{
  "canchaId": "...",
  "nombre": "Juan Pérez",
  "email": "juan@mail.com",
  "telefono": "3001234567",
  "fecha": "2026-05-25",
  "horaInicio": 10,
  "horaFin": 11
}
```

## Estructura

```
src/
  app/          # Páginas y rutas API
  components/   # UI (tarjetas, formulario, lista)
  lib/          # Prisma, lógica de horarios y formato
prisma/         # Esquema y seed
```

## Historial Git (rúbrica)

Ramas por etapa (cada una termina en su commit):

| Rama | Commit |
|------|--------|
| `chore/inicializar-proyecto` | `chore: inicializar proyecto Next.js y Prisma` |
| `feat/db-modelo-seed` | `feat(db): modelo Cancha y Reserva con seed` |
| `feat/api-canchas` | `feat(api): endpoints de canchas y disponibilidad` |
| `feat/api-reservas` | `feat(api): crear y cancelar reservas` |
| `feat/ui` / `main` | `feat(ui): listado, formulario de reserva y mis reservas` |

### Subir a GitHub

1. Crea el repositorio vacío en GitHub: `JuanTabares15/Canchas-tabares` (sin README ni .gitignore).
2. En la carpeta del proyecto:

```bash
git push -u origin main
git push origin chore/inicializar-proyecto feat/db-modelo-seed feat/api-canchas feat/api-reservas feat/ui
```

Si Git pide credenciales, usa tu cuenta de GitHub (HTTPS) o configura SSH.
