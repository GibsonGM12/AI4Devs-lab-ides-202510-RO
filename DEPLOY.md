# Guía de Despliegue - Sistema ATS de Candidatos

Esta guía te ayudará a configurar y ejecutar el proyecto desde cero.

## Requisitos Previos

- Node.js (versión 14 o superior)
- npm (viene con Node.js)
- Docker y Docker Compose (para la base de datos PostgreSQL)
- Git (opcional, para clonar el repositorio)

## Paso 1: Configurar la Base de Datos

### 1.1 Iniciar PostgreSQL con Docker

Desde la **raíz del proyecto**:

```bash
docker-compose up -d
```

Esto iniciará un contenedor PostgreSQL con las siguientes credenciales:
- Host: localhost
- Puerto: 5432
- Usuario: LTIdbUser
- Contraseña: D1ymf8wyQEGthFR1E9xhCq
- Base de datos: LTIdb

### 1.2 Verificar que la base de datos está corriendo

```bash
docker ps
```

Deberías ver un contenedor de PostgreSQL corriendo.

## Paso 2: Configurar el Backend

### 2.1 Navegar a la carpeta del backend

```bash
cd backend
```

### 2.2 Instalar dependencias

```bash
npm install
```

### 2.3 Configurar variables de entorno

Crea un archivo `.env` en la carpeta `backend/` con el siguiente contenido:

```env
DATABASE_URL="postgresql://LTIdbUser:D1ymf8wyQEGthFR1E9xhCq@localhost:5432/LTIdb?schema=public"
JWT_SECRET="tu-secret-key-cambiar-en-produccion"
PORT=3010
```

**Nota:** Ajusta la `DATABASE_URL` si cambiaste las credenciales de Docker.

### 2.4 Generar el cliente de Prisma

```bash
npm run prisma:generate
```

### 2.5 Ejecutar migraciones de Prisma

```bash
npm run prisma:migrate
```

O directamente:

```bash
npx prisma migrate dev
```

Esto creará todas las tablas en la base de datos.

### 2.6 Ejecutar el seed (crear usuario por defecto)

```bash
npm run prisma:seed
```

O directamente:

```bash
npx ts-node prisma/seed.ts
```

Esto creará el usuario reclutador por defecto:
- Email: test@test.com
- Password: test
- Rol: RECRUITER

### 2.7 Iniciar el servidor backend

Para desarrollo:

```bash
npm run dev
```

Para producción:

```bash
npm run build
npm start
```

El backend estará disponible en: `http://localhost:3010`

## Paso 3: Configurar el Frontend

### 3.1 Navegar a la carpeta del frontend

Abre una **nueva terminal** y navega a la carpeta del frontend:

```bash
cd frontend
```

### 3.2 Instalar dependencias

```bash
npm install
```

### 3.3 Configurar variables de entorno

Crea un archivo `.env` en la carpeta `frontend/` con el siguiente contenido:

```env
REACT_APP_API_URL=http://localhost:3010
```

### 3.4 Iniciar el servidor de desarrollo

```bash
npm start
```

El frontend estará disponible en: `http://localhost:3000`

## Paso 4: Acceder a la Aplicación

1. Abre tu navegador y ve a: `http://localhost:3000`
2. Inicia sesión con las credenciales:
   - Email: `test@test.com`
   - Password: `test`

## Comandos de Prisma - Referencia Rápida

Todos estos comandos se ejecutan desde la carpeta **`backend/`**:

### Generar cliente de Prisma
```bash
cd backend
npm run prisma:generate
```

### Crear una nueva migración
```bash
cd backend
npx prisma migrate dev --name nombre_de_la_migracion
```

### Aplicar migraciones pendientes
```bash
cd backend
npx prisma migrate deploy
```

### Ejecutar seed (crear datos iniciales)
```bash
cd backend
npm run prisma:seed
```

### Abrir Prisma Studio (interfaz visual de la BD)
```bash
cd backend
npx prisma studio
```

Esto abrirá una interfaz web en `http://localhost:5555` donde podrás ver y editar los datos.

## Estructura de Comandos por Carpeta

### Comandos en `backend/`:

```bash
cd backend

# Instalar dependencias
npm install

# Generar cliente Prisma
npm run prisma:generate

# Ejecutar migraciones
npm run prisma:migrate
# o
npx prisma migrate dev

# Ejecutar seed
npm run prisma:seed
# o
npx ts-node prisma/seed.ts

# Desarrollo
npm run dev

# Producción
npm run build
npm start
```

### Comandos en `frontend/`:

```bash
cd frontend

# Instalar dependencias
npm install

# Desarrollo
npm start

# Build para producción
npm run build
```

## Solución de Problemas

### Error: "Cannot find module '@prisma/client'"

**Solución:**
```bash
cd backend
npm run prisma:generate
```

### Error: "Database connection failed"

**Solución:**
1. Verifica que Docker esté corriendo: `docker ps`
2. Verifica que el contenedor PostgreSQL esté activo: `docker-compose ps`
3. Verifica la `DATABASE_URL` en `backend/.env`
4. Reinicia el contenedor: `docker-compose restart`

### Error: "Port 3010 already in use"

**Solución:**
1. Cambia el puerto en `backend/.env`: `PORT=3011`
2. Actualiza `frontend/.env`: `REACT_APP_API_URL=http://localhost:3011`

### Error: "Port 3000 already in use"

**Solución:**
El sistema te preguntará si quieres usar otro puerto. Presiona `Y` y acepta.

### Error al ejecutar seed

**Solución:**
```bash
cd backend
npm run prisma:generate
npm run prisma:seed
```

Si persiste, verifica que la migración se haya ejecutado correctamente:
```bash
npx prisma migrate status
```

## Detener los Servicios

### Detener el frontend
Presiona `Ctrl + C` en la terminal donde está corriendo.

### Detener el backend
Presiona `Ctrl + C` en la terminal donde está corriendo.

### Detener la base de datos
Desde la **raíz del proyecto**:

```bash
docker-compose down
```

Para detener y eliminar los volúmenes (esto eliminará todos los datos):

```bash
docker-compose down -v
```

## Verificación del Sistema

### Verificar que todo está funcionando:

1. **Base de datos:**
   ```bash
   docker ps
   ```
   Debe mostrar el contenedor PostgreSQL corriendo.

2. **Backend:**
   - Abre: `http://localhost:3010`
   - Debe mostrar: "Hola LTI!"

3. **Frontend:**
   - Abre: `http://localhost:3000`
   - Debe mostrar la página de login

4. **Login:**
   - Email: `test@test.com`
   - Password: `test`
   - Debe redirigir al dashboard

## Comandos de Producción

### Backend (Producción)

```bash
cd backend
npm run build
npm start
```

### Frontend (Producción)

```bash
cd frontend
npm run build
```

Esto creará una carpeta `build/` con los archivos estáticos listos para servir con cualquier servidor web (nginx, Apache, etc.).

## Notas Importantes

1. **Base de datos:** Asegúrate de que Docker esté corriendo antes de iniciar el backend.

2. **Variables de entorno:** Los archivos `.env` no deben subirse al repositorio. Ya deberían estar en `.gitignore`.

3. **Usuario por defecto:** El seed crea un usuario con credenciales de prueba. En producción, cambia estas credenciales o elimina el seed.

4. **JWT_SECRET:** En producción, usa un secret fuerte y aleatorio para `JWT_SECRET`.

5. **CORS:** El backend está configurado para aceptar peticiones desde `http://localhost:3000`. En producción, ajusta la configuración de CORS según tu dominio.

## Orden Recomendado de Ejecución

1. ✅ Iniciar Docker: `docker-compose up -d` (raíz)
2. ✅ Instalar dependencias backend: `npm install` (backend/)
3. ✅ Generar Prisma: `npm run prisma:generate` (backend/)
4. ✅ Migrar BD: `npm run prisma:migrate` (backend/)
5. ✅ Ejecutar seed: `npm run prisma:seed` (backend/)
6. ✅ Iniciar backend: `npm run dev` (backend/)
7. ✅ Instalar dependencias frontend: `npm install` (frontend/)
8. ✅ Iniciar frontend: `npm start` (frontend/)

¡Listo! El sistema debería estar funcionando completamente.

