# Mini CRUD Backend (NestJS + TypeORM + JWT)

## Requisitos
- Node.js 18+ y npm
- PostgreSQL 14+ (funciona también 15/16/17)
- Opcional: Postman/Insomnia para pruebas

## Configuración
1. Copia el archivo `.env.example` a `.env` y ajusta credenciales.
2. Instala dependencias:
   ```bash
   npm install
   ```
3. Ejecuta migraciones:
   ```bash
   npm run migration:run
   ```
4. Inicia el servidor:
   ```bash
   npm run start:dev
   ```
5. Endpoints:
   - `POST /auth/register` -> { email, password }
   - `POST /auth/login` -> { email, password } -> { access_token }
   - `GET/POST/PATCH/DELETE /tasks` (requiere `Authorization: Bearer <token>`)

## Notas
- `synchronize` está desactivado. El esquema se gestiona con migraciones.
- Las tareas son *por usuario*.
