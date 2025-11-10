# Quickstart - Baseline System State

**Versión:** 0.0.0.001

---

## Resumen

Esta guía rápida documenta cómo ejecutar y probar el sistema en su estado actual (baseline).

---

## Requisitos Previos

- Node.js 18+ o 20+
- Docker Desktop o Docker Engine
- npm (incluido con Node.js)

---

## Instalación

### 1. Clonar e Instalar Dependencias

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configurar Base de Datos

```bash
# Desde la raíz del proyecto
docker-compose up -d
```

Esto inicia PostgreSQL en el puerto 5432.

### 3. Configurar Variables de Entorno

Crear `backend/.env`:

```env
DATABASE_URL=postgresql://LTIdbUser:D1ymf8wyQEGthFR1E9xhCq@localhost:5432/LTIdb
PORT=3010
```

**Nota:** La contraseña está hardcodeada en `docker-compose.yml`. En producción, usar variables de entorno.

### 4. Generar Prisma Client

```bash
cd backend
npm run prisma:generate
```

### 5. (Opcional) Crear Migraciones

```bash
cd backend
npx prisma migrate dev --name init
```

---

## Ejecución

### Desarrollo

**Terminal 1 - Backend:**

```bash
cd backend
npm run dev
```

Servidor disponible en: `http://localhost:3010`

**Terminal 2 - Frontend:**

```bash
cd frontend
npm start
```

Aplicación disponible en: `http://localhost:3000`

**Terminal 3 - Base de Datos:**

```bash
docker-compose up -d
```

Base de datos disponible en: `localhost:5432`

---

## Probar el Sistema

### Endpoint de Salud

```bash
curl http://localhost:3010/
```

**Respuesta esperada:**

```
Hola LTI!
```

### Verificar Base de Datos

```bash
# Conectar a PostgreSQL
docker exec -it <container_id> psql -U LTIdbUser -d LTIdb

# Ver tablas (si las migraciones se ejecutaron)
\dt

# Ver esquema User (si existe)
\d "User"
```

---

## Estructura del Proyecto

```
.
├── backend/
│   ├── src/
│   │   └── index.ts          # Servidor Express
│   └── prisma/
│       └── schema.prisma     # Esquema de BD
├── frontend/
│   └── src/
│       ├── index.tsx          # Bootstrap React
│       └── App.tsx           # Componente principal
└── docker-compose.yml         # PostgreSQL
```

---

## Endpoints Disponibles

### GET /

**URL:** `http://localhost:3010/`

**Método:** GET

**Respuesta:**

- **200 OK**
  - Content-Type: `text/plain`
  - Body: `"Hola LTI!"`

**Ejemplo:**

```bash
curl http://localhost:3010/
```

---

## Componentes Frontend

### App Component

**Ruta:** `frontend/src/App.tsx`

**Descripción:** Componente principal de React con template por defecto de CRA.

**Estado:** Sin estado, sin props, sin efectos.

**Acceso:** `http://localhost:3000`

---

## Troubleshooting

### "Cannot find module '@prisma/client'"

```bash
cd backend
npm run prisma:generate
```

### "DATABASE_URL not found"

Crear `backend/.env` con:

```env
DATABASE_URL=postgresql://LTIdbUser:D1ymf8wyQEGthFR1E9xhCq@localhost:5432/LTIdb
```

### "Port 3010 already in use"

```bash
# Encontrar proceso
lsof -ti:3010

# Matar proceso
lsof -ti:3010 | xargs kill
```

### "Docker container no inicia"

```bash
# Verificar Docker
docker ps

# Ver logs
docker-compose logs
```

---

## Próximos Pasos

1. **Implementar Autenticación**
   - Endpoints de login/logout
   - Middleware de autenticación
   - JWT o cookies

2. **Estructurar Backend**
   - Crear carpetas `routes/`, `controllers/`, `services/`
   - Separar responsabilidades

3. **Implementar CRUD de Users**
   - Endpoints GET, POST, PUT, DELETE para `/api/users`
   - Validaciones
   - Manejo de errores

4. **Conectar Frontend con Backend**
   - Cliente HTTP (axios o fetch)
   - Estado global
   - Routing

5. **Agregar Seguridad**
   - CORS
   - Helmet
   - Rate limiting
   - Validación de inputs

---

## Referencias

- **Documento Técnico Completo:** `docs/LTI-Talent-Tracking-System-Technical-Discovery.md`
- **Spec Baseline:** `specs/000-baseline-system-state/spec.md`
- **API Contract:** `specs/000-baseline-system-state/contracts/api-spec.json`

---

**Versión:** 0.0.0.001  
**Última Actualización:** 2024
