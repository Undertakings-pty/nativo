# Nativo

Tienda en línea de cuidado personal masculino para Panamá (precios en dólares, `es-PA`).

- **frontend/** — Angular 22 (componentes standalone, signals, carga diferida por página)
- **backend/** — NestJS 12 + TypeORM, API REST en `/api`
- **database/** — scripts de SQL Server (esquema y catálogo inicial)
- **design/DESIGN.md** — sistema visual (formato de 9 secciones de
  [awesome-claude-design-examples](https://github.com/philquist/awesome-claude-design-examples))

## Páginas

| Ruta | Contenido |
| --- | --- |
| `/` | Landing: hero, producto estrella, catálogo, rutina, kits |
| `/productos` | Catálogo con filtro por categoría (`?categoria=cabello\|barba\|kits`) |
| `/productos/:slug` | Ficha de producto: precio, cantidad, descripción, ingredientes, modo de uso |
| `/nosotros` | Historia y forma de trabajo |
| `/contacto` | Formulario que guarda el mensaje en SQL Server |
| `/checkout` | Datos de envío y confirmación del pedido |
| `/registro` | Registro de clientes (nombre, correo, fecha de nacimiento, teléfono). Después, la cabecera muestra el nombre del cliente |

El carrito vive en el navegador (`localStorage`). Al confirmar, el backend vuelve a calcular precios y envío
desde la base de datos y descuenta stock dentro de una transacción.

## Productos iniciales

| Producto | Categoría | Precio |
| --- | --- | --- |
| Shampoo Raíz Fuerte (anticaída) | Cabello | $24.90 |
| Shampoo Diario | Cabello | $14.90 |
| Cera Mate | Cabello | $12.90 |
| Kit para Barba | Barba | $39.90 (antes $47.90) |
| Kit de Aseo Personal | Kits | $49.90 (antes $59.90) |

Envío: $5 a todo Panamá, gratis desde $50 (`backend/src/orders/pricing.ts` y `frontend/src/app/core/models.ts`).

Se editan en `backend/src/database/seed-data.ts`; `npm run db:seed-sql` (en `backend/`) regenera
`database/02-seed.sql` y el catálogo de la demo (`frontend/public/demo/`).

## Desarrollo local

Requisitos: Node 22.22+ y Docker (o un SQL Server 2019+ propio).

1. Base de datos (SQL Server 2022 en Docker; crea la base `Nativo`, las tablas y el catálogo):

   ```bash
   docker compose up -d
   ```

2. API en http://localhost:3000/api:

   ```bash
   cd backend && cp .env.example .env && npm install && npm run start:dev
   ```

3. Tienda en http://localhost:4200 (redirige `/api` al backend con `proxy.conf.json`):

   ```bash
   cd frontend && npm install && npm start
   ```

Con un SQL Server propio, ejecuta `database/01-schema.sql` y `database/02-seed.sql` y ajusta `backend/.env`.

## API

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/categories` | Categorías |
| GET | `/api/products?category=&featured=` | Productos activos |
| GET | `/api/products/:slug` | Un producto (404 si no existe) |
| POST | `/api/contact` | Guarda un mensaje de contacto |
| POST | `/api/orders` | Crea un pedido (`409` si no hay stock) |
| GET | `/api/orders/:code` | Consulta un pedido |
| POST | `/api/customers` | Registra un cliente (`409` si el correo ya existe) |

## Demo en GitHub Pages

`.github/workflows/pages.yml` publica en https://undertakings-pty.github.io/nativo/ una versión de
demostración del frontend (`npm run build:pages`). Pages solo sirve archivos estáticos, así que esa versión
lee el catálogo de `frontend/public/demo/*.json` y no guarda pedidos ni mensajes; lo indica con una franja
arriba de la página. Para activarla: Settings > Pages > Source: **GitHub Actions**. Se publica en cada push a
`main` o a mano desde la pestaña Actions.

## Pruebas

```bash
cd backend && npm test
```

```bash
cd backend && npm run test:e2e
```

Las e2e necesitan la base de datos de `docker compose` en marcha.

## Pendiente

- Inicio de sesión: el registro guarda al cliente en SQL Server, pero no hay contraseña; la cuenta se recuerda solo en el navegador donde se registró.
- Envío de los correos de lanzamientos, ofertas y tips a los clientes registrados.
- Pasarela de pago (hoy el pedido queda en estado `pending` y se coordina el pago por correo).
- Envío de correos de confirmación.
- Panel de administración de productos y pedidos.
- Fotografía de producto (hoy hay ilustraciones vectoriales en `frontend/src/app/shared/product-visual.ts`).
