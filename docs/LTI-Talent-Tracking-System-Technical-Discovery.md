# LTI - Talent Tracking System - Documento Técnico de Descubrimiento

**Versión del Proyecto:** 0.0.0.001  
**Fecha de Análisis:** 2024  
**Licencia:** MIT (ver `LICENSE.md`)

---

## 1. Resumen Ejecutivo

### Propósito del Sistema

El **LTI - Talent Tracking System** es una aplicación full-stack diseñada para gestionar y rastrear talento. Según el README (`README.md:2-4`), el proyecto está en fase inicial y proporciona una base arquitectónica con React en el frontend y Express + TypeScript + Prisma en el backend.

**Fuente:** `README.md:2-4`

### Alcance Funcional (Alto Nivel)

**Estado Actual:** El sistema está en una fase muy temprana de desarrollo. Actualmente implementa:

- **Backend:** Servidor Express básico con un único endpoint de salud (`GET /`) que responde "Hola LTI!"
- **Frontend:** Aplicación React con el template por defecto de Create React App
- **Base de Datos:** Esquema Prisma con un modelo `User` básico (id, email, name)
- **Infraestructura:** Docker Compose para PostgreSQL

**Funcionalidades Pendientes:** El sistema aún no implementa:

- Autenticación y autorización
- CRUD completo de entidades
- Rutas estructuradas
- Comunicación Frontend ↔ Backend
- Estado global en frontend
- Routing en frontend
- Validaciones de entrada
- Middlewares de seguridad (CORS, rate limiting, etc.)

**Fuentes:**

- `backend/src/index.ts:14-16` (endpoint único)
- `frontend/src/App.tsx:5-24` (componente básico)
- `backend/prisma/schema.prisma:16-20` (modelo User)

### Stack y Versiones Clave

| Tecnología        | Versión                                                 | Ubicación                                                | Fuente                      |
| ----------------- | ------------------------------------------------------- | -------------------------------------------------------- | --------------------------- |
| **Backend**       |
| Node.js           | (no especificada)                                       | Runtime                                                  | `backend/package.json:6-14` |
| Express           | ^4.19.2                                                 | `backend/package.json:21`                                | `backend/package.json:21`   |
| TypeScript        | ^4.9.5                                                  | `backend/package.json:40`                                | `backend/package.json:40`   |
| Prisma Client     | ^5.13.0                                                 | `backend/package.json:19`                                | `backend/package.json:19`   |
| Prisma CLI        | ^5.13.0                                                 | `backend/package.json:35`                                | `backend/package.json:35`   |
| **Frontend**      |
| React             | ^18.3.1                                                 | `frontend/package.json:14`                               | `frontend/package.json:14`  |
| React DOM         | ^18.3.1                                                 | `frontend/package.json:15`                               | `frontend/package.json:15`  |
| React Scripts     | 5.0.1                                                   | `frontend/package.json:16`                               | `frontend/package.json:16`  |
| TypeScript        | ^4.9.5                                                  | `frontend/package.json:17`                               | `frontend/package.json:17`  |
| **Base de Datos** |
| PostgreSQL        | (latest)                                                | `docker-compose.yml:5`                                   | `docker-compose.yml:5`      |
| **Herramientas**  |
| Jest              | ^29.7.0 (backend), incluido en react-scripts (frontend) | `backend/package.json:33`, `frontend/package.json:6-8`   | `backend/package.json:33`   |
| ESLint            | ^9.2.0 (backend), react-app (frontend)                  | `backend/package.json:30`, `frontend/package.json:26-30` | `backend/package.json:30`   |
| Prettier          | ^3.2.5                                                  | `backend/package.json:34`                                | `backend/package.json:34`   |

### Principales Módulos y Cómo se Integran

**Arquitectura Actual (Mínima):**

1. **Backend (`backend/src/index.ts`):**
   - Inicializa Express, carga variables de entorno con `dotenv`, crea instancia de PrismaClient
   - Expone un único endpoint `GET /` que responde con texto plano
   - Middleware de manejo de errores básico (sin logging estructurado)
   - Servidor escucha en puerto 3010 (hardcodeado)

2. **Frontend (`frontend/src/`):**
   - Bootstrap con `index.tsx` que renderiza `App.tsx` en modo StrictMode
   - Componente `App` muestra template por defecto de CRA
   - No hay comunicación con el backend actualmente

3. **Base de Datos (`backend/prisma/schema.prisma`):**
   - Modelo `User` con campos básicos (id, email único, name opcional)
   - Prisma Client generado pero no utilizado en código actual

4. **Docker (`docker-compose.yml`):**
   - Servicio PostgreSQL con credenciales hardcodeadas
   - Expone puerto 5432 al host

**Flujo de Datos Actual:** No hay flujo de datos entre frontend y backend. El backend es independiente y solo responde a peticiones HTTP básicas.

**Fuentes:**

- `backend/src/index.ts:1-26`
- `frontend/src/index.tsx:1-19`
- `backend/prisma/schema.prisma:16-20`
- `docker-compose.yml:1-13`

### Riesgos y Brechas Detectadas

- **Seguridad Crítica:**
  - Contraseña de PostgreSQL hardcodeada en `docker-compose.yml:8` (riesgo de exposición en repositorio)
  - No hay CORS configurado (frontend no puede comunicarse con backend en producción)
  - No hay validación de inputs
  - No hay autenticación/autorización
  - Variables de entorno no documentadas (`.env` mencionado pero no presente en repo)

- **Arquitectura:**
  - Backend monolítico en un solo archivo (`index.ts`)
  - No hay separación de responsabilidades (rutas, controladores, servicios)
  - Prisma Client inicializado pero no utilizado
  - Frontend sin estado global ni routing
  - No hay comunicación Frontend ↔ Backend

- **Testing:**
  - Test de backend (`app.test.ts:6-9`) espera "Hello World!" pero código actual responde "Hola LTI!" (test desactualizado)
  - Test de frontend básico, solo verifica renderizado

- **Documentación:**
  - README menciona `.env` pero no existe `.env.example`
  - No hay documentación de API (aunque Swagger está en dependencias, no está configurado)

- **DevOps:**
  - No hay Dockerfile para backend/frontend
  - No hay configuración de CI/CD
  - Scripts de build no optimizados para producción

**Fuentes:**

- `docker-compose.yml:8`
- `backend/src/index.ts:1-26`
- `backend/src/tests/app.test.ts:6-9`
- `backend/package.json:22-23` (swagger instalado pero no usado)

---

## 2. Diagramas Arquitectónicos (ASCII)

### Visión General del Sistema

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENTE (Browser)                        │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Frontend React (CRA)                                    │   │
│  │  - Puerto: 3000 (dev)                                    │   │
│  │  - Build: react-scripts                                  │   │
│  │  - Estado: Ninguno (sin Redux/Context)                   │   │
│  │  - Routing: Ninguno                                       │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ (NO IMPLEMENTADO)
                              │ HTTP/HTTPS
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Backend Express + TypeScript                 │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  - Puerto: 3010 (hardcodeado)                           │   │
│  │  - Endpoints: GET /                                      │   │
│  │  - Middleware: Error handler básico                     │   │
│  │  - Sin CORS, sin Auth, sin Validación                   │   │
│  └──────────────────────────────────────────────────────────┘   │
│                              │                                   │
│                              │ Prisma Client                     │
│                              ▼                                   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ DATABASE_URL
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│              PostgreSQL (Docker Container)                      │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  - Puerto: 5432                                           │   │
│  │  - Usuario: LTIdbUser                                     │   │
│  │  - DB: LTIdb                                              │   │
│  │  - Esquema: User (id, email, name)                       │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

**Fuente:** Análisis de `docker-compose.yml`, `backend/src/index.ts`, `frontend/src/index.tsx`

### Capas Backend (Estado Actual vs. Ideal)

**Estado Actual (Monolítico):**

```
┌─────────────────────────────────────────┐
│     backend/src/index.ts                │
│  ┌───────────────────────────────────┐  │
│  │  Express App Setup                │  │
│  │  - dotenv.config()                │  │
│  │  - PrismaClient init              │  │
│  │  - app.get('/')                   │  │
│  │  - Error middleware               │  │
│  │  - app.listen(3010)               │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

**Arquitectura Ideal (No Implementada):**

```
┌─────────────────────────────────────────┐
│         Routes Layer                    │
│  ┌───────────────────────────────────┐  │
│  │  /api/users                        │  │
│  │  /api/auth                         │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│      Controllers Layer                   │
│  ┌───────────────────────────────────┐  │
│  │  UserController                   │  │
│  │  AuthController                   │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│       Services Layer                     │
│  ┌───────────────────────────────────┐  │
│  │  UserService                      │  │
│  │  AuthService                      │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│      Prisma Client                       │
│  ┌───────────────────────────────────┐  │
│  │  prisma.user.findMany()           │  │
│  │  prisma.user.create()             │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│      PostgreSQL Database                 │
└─────────────────────────────────────────┘
```

**Fuente:** `backend/src/index.ts:1-26` (estado actual)

### Capas Frontend (Estado Actual)

```
┌─────────────────────────────────────────┐
│     frontend/src/index.tsx              │
│  ┌───────────────────────────────────┐  │
│  │  ReactDOM.createRoot()            │  │
│  │  - StrictMode                      │  │
│  │  - App component                   │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│     frontend/src/App.tsx                 │
│  ┌───────────────────────────────────┐  │
│  │  Componente Funcional             │  │
│  │  - Sin props                      │  │
│  │  - Sin estado (useState)          │  │
│  │  - Sin efectos (useEffect)        │  │
│  │  - Template CRA por defecto       │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│     Estilos (CSS)                       │
│  ┌───────────────────────────────────┐  │
│  │  App.css, index.css               │  │
│  │  - CSS plano, sin módulos         │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

**Fuente:** `frontend/src/index.tsx:1-19`, `frontend/src/App.tsx:5-24`

### Flujos Críticos

#### Flujo de Autenticación (NO IMPLEMENTADO)

```
TODO: No hay flujo de autenticación implementado.
Búsqueda realizada: backend/src/** (no se encontraron rutas/auth, middlewares/auth)
```

#### Flujo CRUD Principal (NO IMPLEMENTADO)

```
TODO: No hay CRUD implementado.
Búsqueda realizada: backend/src/** (no se encontraron rutas, controladores, servicios)
```

#### Flujo Actual (Único Endpoint)

```
Cliente HTTP
    │
    │ GET http://localhost:3010/
    ▼
┌─────────────────────────────────────────┐
│  Express App (backend/src/index.ts:14) │
│  ┌───────────────────────────────────┐  │
│  │  app.get('/', (req, res) => {      │  │
│  │    res.send('Hola LTI!');         │  │
│  │  });                               │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
    │
    │ 200 OK "Hola LTI!"
    ▼
Cliente HTTP
```

**Fuente:** `backend/src/index.ts:14-16`

---

## 3. Mapa Completo de Archivos y Directorios

### Árbol de Directorios (Hasta 4 Niveles)

```
AI4Devs-lab-ides-S2509/
├── backend/
│   ├── jest.config.js
│   ├── package-lock.json
│   ├── package.json
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── index.ts
│   │   └── tests/
│   │       ├── app.test.js
│   │       └── app.test.ts
│   └── tsconfig.json
├── docker-compose.yml
├── frontend/
│   ├── jest.config.js
│   ├── package-lock.json
│   ├── package.json
│   ├── public/
│   │   ├── favicon.ico
│   │   ├── index.html
│   │   ├── logo192.png
│   │   ├── logo512.png
│   │   ├── manifest.json
│   │   └── robots.txt
│   ├── README.md
│   ├── src/
│   │   ├── App.css
│   │   ├── App.tsx
│   │   ├── index.css
│   │   ├── index.tsx
│   │   ├── logo.svg
│   │   ├── react-app-env.d.ts
│   │   ├── reportWebVitals.ts
│   │   ├── setupTests.ts
│   │   └── tests/
│   │       └── App.test.tsx
│   └── tsconfig.json
├── LICENSE.md
├── README.md
└── VERSION
```

**Fuente:** Análisis de estructura de directorios

### Descripción de Carpetas Principales

#### `backend/`

**Propósito:** Código del servidor Express + TypeScript + Prisma

**Contenido:**

- `src/`: Código fuente TypeScript
  - `index.ts`: Punto de entrada del servidor (único archivo de lógica)
  - `tests/`: Tests unitarios (Jest)
- `prisma/`: Configuración y esquema de Prisma ORM
  - `schema.prisma`: Definición de modelos de base de datos
- `package.json`: Dependencias y scripts del backend
- `tsconfig.json`: Configuración de TypeScript
- `jest.config.js`: Configuración de Jest para tests

**Fuente:** `README.md:8-13`, `backend/src/index.ts`

#### `frontend/`

**Propósito:** Aplicación React creada con Create React App

**Contenido:**

- `src/`: Código fuente React/TypeScript
  - `index.tsx`: Punto de entrada (bootstrap de React)
  - `App.tsx`: Componente principal
  - `tests/`: Tests unitarios
- `public/`: Archivos estáticos servidos directamente
  - `index.html`: Template HTML principal
  - Assets (favicon, logos, manifest.json)
- `package.json`: Dependencias y scripts del frontend
- `tsconfig.json`: Configuración de TypeScript
- `jest.config.js`: Configuración de Jest para tests

**Fuente:** `README.md:14-17`, `frontend/src/index.tsx`

#### `prisma/` (dentro de `backend/`)

**Propósito:** Esquema y migraciones de Prisma ORM

**Contenido:**

- `schema.prisma`: Definición de modelos, generador y datasource
- **TODO:** No hay carpeta `migrations/` (no se han ejecutado migraciones)
- **TODO:** No hay archivo `seed.ts` o `seed.js`

**Fuente:** `backend/prisma/schema.prisma:1-20`

### Archivos de Configuración Clave

| Archivo              | Ubicación         | Propósito                                                                             | Fuente                                            |
| -------------------- | ----------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `tsconfig.json`      | `backend/`        | Configuración TypeScript para backend (target: es5, module: commonjs, outDir: dist)   | `backend/tsconfig.json:1-13`                      |
| `tsconfig.json`      | `frontend/`       | Configuración TypeScript para frontend (target: es5, jsx: react-jsx, noEmit: true)    | `frontend/tsconfig.json:1-26`                     |
| `schema.prisma`      | `backend/prisma/` | Esquema de base de datos Prisma (generator, datasource, modelos)                      | `backend/prisma/schema.prisma:1-20`               |
| `docker-compose.yml` | Raíz              | Configuración Docker Compose para PostgreSQL                                          | `docker-compose.yml:1-13`                         |
| `jest.config.js`     | `backend/`        | Configuración Jest para backend (transform ts-jest, testRegex)                        | `backend/jest.config.js:1-8`                      |
| `jest.config.js`     | `frontend/`       | Configuración Jest para frontend (roots: src/tests/)                                  | `frontend/jest.config.js:1-8`                     |
| `package.json`       | `backend/`        | Dependencias, scripts y metadatos del backend                                         | `backend/package.json:1-42`                       |
| `package.json`       | `frontend/`       | Dependencias, scripts y metadatos del frontend                                        | `frontend/package.json:1-44`                      |
| `.env`               | `backend/`        | **TODO:** Mencionado en README pero no presente en repo. Debe contener `DATABASE_URL` | `README.md:13`, `backend/prisma/schema.prisma:13` |
| `.env.example`       | `backend/`        | **TODO:** No existe. Debería documentar variables de entorno requeridas               | Búsqueda: `**/.env*` (no encontrado)              |
| `Dockerfile`         | `backend/`        | **TODO:** No existe. Necesario para containerizar backend                             | Búsqueda: `**/Dockerfile*` (no encontrado)        |
| `Dockerfile`         | `frontend/`       | **TODO:** No existe. Necesario para containerizar frontend                            | Búsqueda: `**/Dockerfile*` (no encontrado)        |
| `webpack.config.js`  | `frontend/`       | **NO APLICABLE:** CRA usa webpack internamente, no expuesto                           | `frontend/package.json:16` (react-scripts)        |
| `vite.config.*`      | `frontend/`       | **NO APLICABLE:** Proyecto usa CRA, no Vite                                           | N/A                                               |
| `.eslintrc.*`        | `backend/`        | **TODO:** ESLint configurado en package.json pero no hay archivo dedicado             | `backend/package.json:30-32`                      |
| `.prettierrc`        | `backend/`        | **TODO:** Prettier instalado pero no hay archivo de configuración                     | `backend/package.json:34`                         |

---

## 4. Dependencias y Configuraciones

### Tabla de Dependencias por Proyecto

#### Backend (`backend/package.json`)

| Paquete                  | Versión   | Tipo | Uso en el Código                                                         | Fuente                                                       |
| ------------------------ | --------- | ---- | ------------------------------------------------------------------------ | ------------------------------------------------------------ |
| `@prisma/client`         | ^5.13.0   | prod | Importado en `src/index.ts:3`, instanciado en línea 7, pero no utilizado | `backend/package.json:19`, `backend/src/index.ts:3,7`        |
| `dotenv`                 | ^16.4.5   | prod | Usado en `src/index.ts:6` para cargar variables de entorno               | `backend/package.json:20`, `backend/src/index.ts:4,6`        |
| `express`                | ^4.19.2   | prod | Framework principal, usado en `src/index.ts:2,9,14,24`                   | `backend/package.json:21`, `backend/src/index.ts:2,9,14,24`  |
| `swagger-jsdoc`          | ^6.2.8    | prod | **NO USADO:** Instalado pero no importado ni configurado                 | `backend/package.json:22`                                    |
| `swagger-ui-express`     | ^5.0.0    | prod | **NO USADO:** Instalado pero no importado ni configurado                 | `backend/package.json:23`                                    |
| `@types/express`         | ^4.17.9   | dev  | Tipos para Express                                                       | `backend/package.json:26`                                    |
| `@types/jest`            | ^29.5.12  | dev  | Tipos para Jest                                                          | `backend/package.json:27`                                    |
| `@types/node`            | ^20.12.10 | dev  | Tipos para Node.js                                                       | `backend/package.json:28`                                    |
| `@types/supertest`       | ^6.0.2    | dev  | Tipos para Supertest                                                     | `backend/package.json:29`                                    |
| `eslint`                 | ^9.2.0    | dev  | Linter (no configurado en archivo dedicado)                              | `backend/package.json:30`                                    |
| `eslint-config-prettier` | ^9.1.0    | dev  | Configuración ESLint para Prettier                                       | `backend/package.json:31`                                    |
| `eslint-plugin-prettier` | ^5.1.3    | dev  | Plugin Prettier para ESLint                                              | `backend/package.json:32`                                    |
| `jest`                   | ^29.7.0   | dev  | Framework de testing                                                     | `backend/package.json:33`                                    |
| `prettier`               | ^3.2.5    | dev  | Formateador de código                                                    | `backend/package.json:34`                                    |
| `prisma`                 | ^5.13.0   | dev  | CLI de Prisma para migraciones y generación de cliente                   | `backend/package.json:35`                                    |
| `supertest`              | ^7.0.0    | dev  | Usado en `src/tests/app.test.ts:1` para tests HTTP                       | `backend/package.json:36`, `backend/src/tests/app.test.ts:1` |
| `ts-jest`                | ^29.1.2   | dev  | Transformador TypeScript para Jest                                       | `backend/package.json:37`                                    |
| `ts-node`                | ^9.1.1    | dev  | Ejecutor TypeScript para Node                                            | `backend/package.json:38`                                    |
| `ts-node-dev`            | ^1.1.6    | dev  | Usado en script `dev` para hot-reload                                    | `backend/package.json:39`, `backend/package.json:8`          |
| `typescript`             | ^4.9.5    | dev  | Compilador TypeScript                                                    | `backend/package.json:40`                                    |

#### Frontend (`frontend/package.json`)

| Paquete                       | Versión   | Tipo | Uso en el Código                                                    | Fuente                                                                              |
| ----------------------------- | --------- | ---- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `@testing-library/jest-dom`   | ^5.17.0   | prod | Usado en `src/setupTests.ts:5` para matchers de DOM                 | `frontend/package.json:6`, `frontend/src/setupTests.ts:5`                           |
| `@testing-library/react`      | ^13.4.0   | prod | Usado en `src/tests/App.test.tsx:2` para renderizado en tests       | `frontend/package.json:7`, `frontend/src/tests/App.test.tsx:2`                      |
| `@testing-library/user-event` | ^13.5.0   | prod | **NO USADO:** Instalado pero no importado                           | `frontend/package.json:8`                                                           |
| `@types/jest`                 | ^27.5.2   | dev  | Tipos para Jest                                                     | `frontend/package.json:9`                                                           |
| `@types/node`                 | ^16.18.97 | dev  | Tipos para Node.js                                                  | `frontend/package.json:10`                                                          |
| `@types/react`                | ^18.3.1   | dev  | Tipos para React                                                    | `frontend/package.json:11`                                                          |
| `@types/react-dom`            | ^18.3.0   | dev  | Tipos para React DOM                                                | `frontend/package.json:12`                                                          |
| `dotenv`                      | ^16.4.5   | prod | **NO USADO:** Instalado pero no importado                           | `frontend/package.json:13`                                                          |
| `react`                       | ^18.3.1   | prod | Framework principal, usado en `src/index.tsx:1,11`, `src/App.tsx:1` | `frontend/package.json:14`, `frontend/src/index.tsx:1,11`, `frontend/src/App.tsx:1` |
| `react-dom`                   | ^18.3.1   | prod | Usado en `src/index.tsx:2,7` para renderizado                       | `frontend/package.json:15`, `frontend/src/index.tsx:2,7`                            |
| `react-scripts`               | 5.0.1     | prod | Scripts de build y desarrollo (CRA)                                 | `frontend/package.json:16`                                                          |
| `typescript`                  | ^4.9.5    | dev  | Compilador TypeScript                                               | `frontend/package.json:17`                                                          |
| `web-vitals`                  | ^2.1.4    | prod | Usado en `src/reportWebVitals.ts:1,5` para métricas de performance  | `frontend/package.json:18`, `frontend/src/reportWebVitals.ts:1,5`                   |

### Configuraciones de Build

#### Backend

**TypeScript (`backend/tsconfig.json`):**

- `target`: `es5` - Código compilado a ES5
- `module`: `commonjs` - Módulos CommonJS
- `outDir`: `./dist` - Salida de compilación
- `strict`: `true` - Modo estricto habilitado
- `esModuleInterop`: `true` - Interoperabilidad con módulos ES
- `skipLibCheck`: `true` - Omite verificación de tipos en archivos .d.ts
- `forceConsistentCasingInFileNames`: `true` - Fuerza consistencia en nombres de archivos

**Fuente:** `backend/tsconfig.json:1-13`

**Build Process:**

- Script `build`: `tsc` - Compila TypeScript a JavaScript en `dist/`
- Script `start`: `node dist/index.js` - Ejecuta el código compilado
- Script `dev`: `ts-node-dev --respawn --transpile-only src/index.ts` - Desarrollo con hot-reload

**Fuente:** `backend/package.json:7-9`

#### Frontend

**Create React App (CRA):**

- Build tool: `react-scripts` (Webpack interno, no expuesto)
- TypeScript configurado pero no emitido (`noEmit: true`)
- JSX: `react-jsx` (nuevo transform de React 17+)
- Target: `es5` con polyfills automáticos

**Fuente:** `frontend/tsconfig.json:1-26`, `frontend/package.json:16`

**Build Process:**

- Script `build`: `react-scripts build` - Crea bundle optimizado en `build/`
- Script `start`: `react-scripts start` - Servidor de desarrollo (puerto 3000)
- Script `test`: `jest --config jest.config.js` - Ejecuta tests

**Fuente:** `frontend/package.json:20-23`

**ESLint/Prettier:**

- **Backend:** ESLint y Prettier instalados pero sin archivos de configuración dedicados
- **Frontend:** ESLint configurado vía `package.json` con `react-app` y `react-app/jest`

**Fuente:**

- `backend/package.json:30-34`
- `frontend/package.json:26-30`

### Scripts Disponibles

#### Backend (`backend/package.json:6-13`)

| Script            | Comando                                               | Descripción                           | Entorno |
| ----------------- | ----------------------------------------------------- | ------------------------------------- | ------- |
| `start`           | `node dist/index.js`                                  | Ejecuta el servidor compilado         | prod    |
| `dev`             | `ts-node-dev --respawn --transpile-only src/index.ts` | Servidor de desarrollo con hot-reload | dev     |
| `build`           | `tsc`                                                 | Compila TypeScript a JavaScript       | ambos   |
| `test`            | `jest`                                                | Ejecuta tests con Jest                | dev     |
| `prisma:init`     | `npx prisma init`                                     | Inicializa Prisma (ya ejecutado)      | dev     |
| `prisma:generate` | `npx prisma generate`                                 | Genera Prisma Client                  | ambos   |
| `start:prod`      | `npm run build && npm start`                          | Build y start en un comando           | prod    |

**Fuente:** `backend/package.json:6-13`

#### Frontend (`frontend/package.json:20-24`)

| Script  | Comando                        | Descripción                                    | Entorno |
| ------- | ------------------------------ | ---------------------------------------------- | ------- |
| `start` | `react-scripts start`          | Servidor de desarrollo (puerto 3000)           | dev     |
| `build` | `react-scripts build`          | Crea bundle de producción en `build/`          | prod    |
| `test`  | `jest --config jest.config.js` | Ejecuta tests en modo watch                    | dev     |
| `eject` | `react-scripts eject`          | Expone configuración de Webpack (irreversible) | dev     |

**Fuente:** `frontend/package.json:20-24`

### Variables de Entorno

| Nombre         | Ubicación                        | Módulo que la usa                                     | Obligatoria | Descripción                                   | Valor de ejemplo                                                     | Fuente                                                       |
| -------------- | -------------------------------- | ----------------------------------------------------- | ----------- | --------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------ |
| `DATABASE_URL` | `backend/.env` (TODO: no existe) | `backend/prisma/schema.prisma:13`                     | Sí          | URL de conexión a PostgreSQL                  | `postgresql://LTIdbUser:D1ymf8wyQEGthFR1E9xhCq@localhost:5432/LTIdb` | `backend/prisma/schema.prisma:13`, `docker-compose.yml:8-10` |
| `PORT`         | `backend/.env` (TODO: no existe) | **NO USADO:** Puerto hardcodeado en `src/index.ts:12` | No          | Puerto del servidor Express                   | `3010`                                                               | `backend/src/index.ts:12`                                    |
| `NODE_ENV`     | Sistema/`.env`                   | **NO USADO:** No referenciado en código               | No          | Entorno de ejecución (development/production) | `development` o `production`                                         | Búsqueda: `NODE_ENV` (no encontrado)                         |

**Notas:**

- El archivo `.env` está mencionado en `README.md:13` pero no existe en el repositorio
- El puerto está hardcodeado en `backend/src/index.ts:12` en lugar de usar variable de entorno
- Las credenciales de PostgreSQL están hardcodeadas en `docker-compose.yml:8-10` (riesgo de seguridad)

**Fuente:**

- `backend/prisma/schema.prisma:13`
- `backend/src/index.ts:12`
- `docker-compose.yml:8-10`
- `README.md:13`

---

## 5. Arquitectura Backend (Express + TS + Prisma)

### Rutas/Endpoints

| Método | Ruta | Controlador/Handler                | Middleware(s) | Auth requerida | Request (query/body/params) | Response (status, shape)              | Fuente                       |
| ------ | ---- | ---------------------------------- | ------------- | -------------- | --------------------------- | ------------------------------------- | ---------------------------- |
| GET    | `/`  | Handler inline en `index.ts:14-16` | Ninguno       | No             | Ninguno                     | `200 OK`, `text/plain`: `"Hola LTI!"` | `backend/src/index.ts:14-16` |

**Notas:**

- No hay estructura de rutas (no existe carpeta `routes/`)
- No hay controladores separados (handler inline)
- No hay middleware de autenticación
- No hay validación de entrada
- No hay documentación Swagger (aunque las dependencias están instaladas)

**Fuente:** `backend/src/index.ts:14-16`

### Controladores y Servicios

**Estado Actual:** No hay controladores ni servicios implementados. Toda la lógica está en `backend/src/index.ts`.

**Arquitectura Esperada (No Implementada):**

- **Controladores:** Deberían estar en `backend/src/controllers/` y manejar requests/responses
- **Servicios:** Deberían estar en `backend/src/services/` y contener lógica de negocio
- **Relación con Prisma:** Los servicios deberían usar `prisma` para acceder a la base de datos

**Fuente:** Búsqueda: `backend/src/**` (solo existe `index.ts` y `tests/`)

### Prisma

#### Modelos

**Modelo: User**

```prisma
model User {
  id    Int     @id @default(autoincrement())
  email String  @unique
  name  String?
}
```

**Campos:**

- `id`: `Int` - Clave primaria, autoincremental
- `email`: `String` - Único, requerido
- `name`: `String?` - Opcional (nullable)

**Índices:**

- Índice único implícito en `email` (`@unique`)

**Relaciones:** Ninguna

**Fuente:** `backend/prisma/schema.prisma:16-20`

#### Relaciones

**Estado Actual:** No hay relaciones definidas. El modelo `User` es independiente.

**Diagrama ASCII:**

```
┌─────────────┐
│    User     │
├─────────────┤
│ id (PK)     │
│ email (UK)  │
│ name        │
└─────────────┘
```

**Fuente:** `backend/prisma/schema.prisma:16-20`

#### Migrations y Seeds

**Migrations:**

- **TODO:** No hay carpeta `backend/prisma/migrations/`
- **Estado:** El esquema existe pero no se han ejecutado migraciones
- **Comando para crear migración:** `npx prisma migrate dev --name init` (no ejecutado)

**Seeds:**

- **TODO:** No hay archivo `backend/prisma/seed.ts` o `seed.js`
- **Comando para ejecutar seed:** `npx prisma db seed` (no configurado)

**Fuente:** Búsqueda: `backend/prisma/migrations/**`, `backend/prisma/seed*` (no encontrado)

### Middlewares

**Middlewares Implementados:**

1. **Error Handler (`backend/src/index.ts:18-22`):**
   - Tipo: `(err, req, res, next) => {}`
   - Propósito: Captura errores no manejados
   - Comportamiento: Loggea error a consola, responde `500` con texto plano "Something broke!"
   - **Problema:** No hay logging estructurado, no diferencia tipos de error

**Middlewares No Implementados (pero necesarios):**

- **CORS:** No configurado (frontend no puede comunicarse con backend)
- **Body Parser:** No configurado (Express 4.19+ tiene json parser por defecto, pero no se usa)
- **Autenticación:** No implementado
- **Validación:** No implementado
- **Rate Limiting:** No implementado
- **Logging:** Solo `console.error` básico
- **Helmet:** No instalado (seguridad de headers HTTP)

**Fuente:** `backend/src/index.ts:18-22`

### Conexión DB

**Inicialización de Prisma Client:**

```typescript
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
```

**Ubicación:** `backend/src/index.ts:3,7`

**Estrategia de Pool:**

- Prisma Client maneja el pool de conexiones automáticamente
- No hay configuración explícita de pool size o timeouts
- **TODO:** Configurar `DATABASE_URL` con parámetros de pool si es necesario

**Gestión de Errores:**

- **Problema:** No hay manejo de errores de conexión
- **TODO:** Implementar try/catch en inicialización y manejo de desconexiones

**Uso Actual:**

- Prisma Client se inicializa pero **no se utiliza** en ningún endpoint

**Fuente:** `backend/src/index.ts:3,7`

### Validaciones y Esquemas

**Estado Actual:** No hay validaciones implementadas.

**Librerías Disponibles (No Usadas):**

- **TODO:** No hay librería de validación instalada (Zod, Joi, express-validator, etc.)

**Recomendaciones:**

- Instalar `zod` o `joi` para validación de schemas
- Instalar `express-validator` para validación de requests
- Crear schemas de validación para cada endpoint

**Fuente:** Búsqueda: `zod|joi|express-validator|validator` en `backend/package.json` (no encontrado)

---

## 6. Arquitectura Frontend (React CRA)

### Estructura de Componentes

**Componentes Existentes:**

1. **App (`frontend/src/App.tsx`):**
   - Tipo: Componente funcional
   - Props: Ninguna
   - Estado: Ninguno
   - Efectos: Ninguno
   - Contenido: Template por defecto de CRA con logo y enlace "Learn React"

2. **Componentes Comunes:** No existen

3. **Layout:** No existe (no hay estructura de layout)

4. **Páginas:** No existen (no hay routing)

**Fuente:** `frontend/src/App.tsx:5-24`

### Estado Global

**Estado Global:** No implementado.

**Librerías de Estado Disponibles:** Ninguna instalada (Redux, Zustand, Context API no configurado).

**Recomendaciones:**

- Implementar Context API para estado simple
- O instalar Zustand/Redux Toolkit para estado complejo

**Fuente:** Búsqueda: `redux|zustand|context` en `frontend/package.json` (no encontrado)

### Routing

**Routing:** No implementado.

**Librerías de Routing:** Ninguna instalada (React Router no presente).

**Rutas Declaradas:** Ninguna

**Guards/Protecciones:** No aplicable (no hay routing)

**Not Found:** No aplicable

**Fuente:** Búsqueda: `react-router|@reach/router` en `frontend/package.json` (no encontrado)

### Estilos

**Sistema de Estilos:** CSS plano (sin módulos, sin CSS-in-JS).

**Archivos de Estilos:**

- `frontend/src/App.css`: Estilos para componente App (centrado, logo animado, header oscuro)
- `frontend/src/index.css`: Estilos globales (fuentes del sistema, reset básico)

**Organización:** Estilos globales y por componente en archivos separados.

**Librerías CSS:** Ninguna (Tailwind, styled-components, CSS Modules no usados).

**Fuente:**

- `frontend/src/App.css:1-38`
- `frontend/src/index.css:1-13`

### Comunicación con API

**Cliente HTTP:** No implementado.

**Librerías:** Ninguna instalada (axios, fetch nativo no usado).

**Interceptores:** No aplicable

**Manejo de Errores:** No aplicable

**Reintentos:** No aplicable

**Fuente:** Búsqueda: `axios|fetch` en `frontend/src/**` (no encontrado)

### Gestión de Formularios

**Librerías:** Ninguna instalada (Formik, React Hook Form no presentes).

**Validaciones:** No implementadas

**Flujos:** No hay formularios

**Fuente:** Búsqueda: `formik|react-hook-form` en `frontend/package.json` (no encontrado)

### i18n y Accesibilidad

**i18n (Internacionalización):** No implementado.

**Accesibilidad:**

- HTML semántico básico en `App.tsx`
- No hay ARIA labels explícitos
- No hay gestión de foco
- No hay soporte para lectores de pantalla avanzado

**Fuente:** `frontend/src/App.tsx:5-24`

---

## 7. Flujos de Usuario

### Autenticación y Autorización

**Estado:** No implementado.

**Tipo:** N/A

**Almacenamiento:** N/A

**Expiración/Refresh:** N/A

**Middlewares/Guards:** N/A

**TODO:**

- Implementar JWT o cookies para autenticación
- Crear endpoints `/api/auth/login`, `/api/auth/logout`, `/api/auth/refresh`
- Implementar middleware de autenticación en backend
- Implementar guards en frontend (cuando se agregue routing)

**Fuente:** Búsqueda: `auth|jwt|session|cookie` en `backend/src/**`, `frontend/src/**` (no encontrado)

### CRUD Principales

**Estado:** No implementado.

**Entidades Esperadas (basado en nombre del proyecto "Talent Tracking"):**

- **TODO:** Talent (candidatos)
- **TODO:** Jobs (posiciones)
- **TODO:** Pipelines (procesos de selección)
- **TODO:** Matches (coincidencias)
- **TODO:** User (ya existe modelo, pero sin endpoints)

**Flujos Esperados (No Implementados):**

```
TODO: No hay flujos CRUD implementados.
Búsqueda realizada: backend/src/** (no se encontraron rutas, controladores, servicios)
```

### Flujos de Negocio Específicos

**Tracking de Talento:** No implementado

**Etapas de Proceso:** No implementado

**Notificaciones:** No implementado

**Adjuntos:** No implementado

**Estados y Transiciones:** No implementado

**Fuente:** Análisis del código actual (solo endpoint básico `GET /`)

---

## 8. Docker, Base de Datos y Entornos

### docker-compose.yml

**Servicios:**

| Servicio | Imagen              | Build Context        | Puertos     | Dependencias | Volúmenes                | Redes   | Variables                                           |
| -------- | ------------------- | -------------------- | ----------- | ------------ | ------------------------ | ------- | --------------------------------------------------- |
| `db`     | `postgres` (latest) | N/A (imagen oficial) | `5432:5432` | Ninguna      | Ninguno (datos efímeros) | default | `POSTGRES_PASSWORD`, `POSTGRES_USER`, `POSTGRES_DB` |

**Configuración Detallada:**

```yaml
version: "3.1"

services:
  db:
    image: postgres
    restart: always
    environment:
      POSTGRES_PASSWORD: D1ymf8wyQEGthFR1E9xhCq
      POSTGRES_USER: LTIdbUser
      POSTGRES_DB: LTIdb
    ports:
      - 5432:5432
```

**Problemas Detectados:**

- Contraseña hardcodeada en el archivo (riesgo de seguridad)
- No hay volúmenes persistentes (datos se pierden al eliminar contenedor)
- No hay red personalizada
- No hay healthchecks

**Fuente:** `docker-compose.yml:1-13`

### Dockerfile(s)

**Backend Dockerfile:** No existe

**Frontend Dockerfile:** No existe

**TODO:** Crear Dockerfiles multi-stage para optimizar builds de producción

**Fuente:** Búsqueda: `**/Dockerfile*` (no encontrado)

### PostgreSQL

**Esquema (derivado de Prisma):**

**Tabla: User**

| Columna | Tipo      | Nullable | Default          | Constraints |
| ------- | --------- | -------- | ---------------- | ----------- |
| `id`    | `integer` | NO       | `auto_increment` | PRIMARY KEY |
| `email` | `text`    | NO       | -                | UNIQUE      |
| `name`  | `text`    | YES      | `NULL`           | -           |

**Índices:**

- `PRIMARY KEY` en `id`
- `UNIQUE` en `email`

**Notas de Performance:**

- No hay índices adicionales (esquema mínimo)
- No hay particionamiento
- No hay configuración de conexiones/pool

**Fuente:** `backend/prisma/schema.prisma:16-20`

### Migraciones

**Estado:** No se han ejecutado migraciones.

**Cómo Correr Migraciones:**

```bash
cd backend
npx prisma migrate dev --name init
```

**Orden y Efectos:**

- **TODO:** No hay migraciones existentes para documentar

**Fuente:** Búsqueda: `backend/prisma/migrations/**` (no encontrado)

### Seeds

**Estado:** No hay seeds configurados.

**Datos Iniciales:** Ninguno

**Comandos:**

- **TODO:** Configurar `prisma.seed` en `package.json`
- **TODO:** Crear `prisma/seed.ts` con datos iniciales

**Fuente:** Búsqueda: `backend/prisma/seed*` (no encontrado)

### Desarrollo vs Producción

#### Scripts de Build y Arranque

**Desarrollo:**

**Backend:**

```bash
cd backend
npm run dev  # ts-node-dev con hot-reload
```

**Frontend:**

```bash
cd frontend
npm start  # react-scripts start (puerto 3000)
```

**Base de Datos:**

```bash
docker-compose up -d  # PostgreSQL en puerto 5432
```

**Fuente:** `backend/package.json:8`, `frontend/package.json:21`, `docker-compose.yml:1-13`

**Producción:**

**Backend:**

```bash
cd backend
npm run build  # Compila TypeScript
npm start  # Ejecuta dist/index.js
# O en un solo comando:
npm run start:prod
```

**Frontend:**

```bash
cd frontend
npm run build  # Crea bundle en build/
# Servir build/ con servidor estático (nginx, serve, etc.)
```

**Fuente:** `backend/package.json:7,9,13`, `frontend/package.json:22`

#### Configuraciones Distintas

**Variables de Entorno:**

**Desarrollo:**

- `DATABASE_URL`: `postgresql://LTIdbUser:D1ymf8wyQEGthFR1E9xhCq@localhost:5432/LTIdb`
- `NODE_ENV`: `development` (implícito)
- `PORT`: `3010` (hardcodeado)

**Producción:**

- **TODO:** Configurar `DATABASE_URL` para producción (servidor remoto)
- **TODO:** Configurar `NODE_ENV=production`
- **TODO:** Usar variable de entorno para `PORT`

**CORS:**

- **Desarrollo:** No configurado (problema: frontend en 3000 no puede llamar a backend en 3010)
- **Producción:** No configurado (necesario para desplegar)

**Logging:**

- **Desarrollo:** `console.error` básico
- **Producción:** **TODO:** Implementar logging estructurado (Winston, Pino)

**Fuente:** `backend/src/index.ts:12,19`, `docker-compose.yml:8-10`

#### Variables Críticas por Entorno

| Variable       | Desarrollo                                        | Producción                      | Fuente                    |
| -------------- | ------------------------------------------------- | ------------------------------- | ------------------------- |
| `DATABASE_URL` | `postgresql://LTIdbUser:...@localhost:5432/LTIdb` | **TODO:** Servidor remoto       | `docker-compose.yml:8-10` |
| `PORT`         | `3010` (hardcodeado)                              | **TODO:** Variable de entorno   | `backend/src/index.ts:12` |
| `NODE_ENV`     | `development` (implícito)                         | `production`                    | N/A                       |
| `CORS_ORIGIN`  | **TODO:** `http://localhost:3000`                 | **TODO:** Dominio de producción | N/A                       |

---

## 9. Código y Patrones

### Snippets Clave

#### Bootstrap del Server Express

```1:26:backend/src/index.ts
import { Request, Response, NextFunction } from 'express';
import express from 'express';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();
const prisma = new PrismaClient();

export const app = express();
export default prisma;

const port = 3010;

app.get('/', (req, res) => {
  res.send('Hola LTI!');
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.type('text/plain');
  res.status(500).send('Something broke!');
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
```

**Características:**

- Carga variables de entorno con `dotenv`
- Inicializa Prisma Client (pero no lo usa)
- Crea app Express y la exporta (útil para tests)
- Puerto hardcodeado
- Middleware de errores básico
- No hay body parser explícito (Express 4.19+ lo incluye por defecto)

**Fuente:** `backend/src/index.ts:1-26`

#### Registro de Rutas

**Estado Actual:** No hay registro de rutas estructurado. Solo un handler inline.

**Patrón Esperado (No Implementado):**

```typescript
// backend/src/routes/index.ts
import { Router } from "express";
import userRoutes from "./users";
import authRoutes from "./auth";

const router = Router();
router.use("/users", userRoutes);
router.use("/auth", authRoutes);
export default router;

// backend/src/index.ts
import routes from "./routes";
app.use("/api", routes);
```

**Fuente:** `backend/src/index.ts:14-16` (handler inline)

#### Conexión Prisma

```3:7:backend/src/index.ts
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();
const prisma = new PrismaClient();
```

**Notas:**

- Prisma Client se inicializa pero no se usa en ningún endpoint
- `DATABASE_URL` debe estar en `.env` (archivo no presente en repo)
- No hay manejo de errores de conexión
- No hay cierre graceful de conexiones

**Fuente:** `backend/src/index.ts:3,7`

#### Manejo Centralizado de Errores

```18:22:backend/src/index.ts
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.type('text/plain');
  res.status(500).send('Something broke!');
});
```

**Problemas:**

- No diferencia tipos de error
- No estructura respuestas de error
- No loggea información de request (URL, método, headers)
- Siempre responde 500 (debería usar códigos HTTP apropiados)

**Fuente:** `backend/src/index.ts:18-22`

#### Cliente API en Frontend e Interceptores

**Estado:** No implementado.

**Patrón Esperado (No Implementado):**

```typescript
// frontend/src/api/client.ts
import axios from "axios";

const client = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:3010",
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirigir a login
    }
    return Promise.reject(error);
  },
);

export default client;
```

**Fuente:** Búsqueda: `axios|fetch|api` en `frontend/src/**` (no encontrado)

#### Setup de Estado Global

**Estado:** No implementado.

**Patrón Esperado con Context API (No Implementado):**

```typescript
// frontend/src/context/AppContext.tsx
import React, { createContext, useContext, useState } from 'react';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  return (
    <AppContext.Provider value={{ user, setUser }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
```

**Fuente:** Búsqueda: `context|redux|zustand` en `frontend/src/**` (no encontrado)

### Patrones Arquitectónicos

**Estado Actual:**

- **Monolítico:** Todo el código backend en un solo archivo
- **Sin capas:** No hay separación de responsabilidades
- **Sin inyección de dependencias:** Dependencias hardcodeadas
- **Sin DTOs:** No hay objetos de transferencia de datos
- **Sin repositorios:** Acceso directo a Prisma (cuando se use)
- **Sin servicios:** Lógica de negocio mezclada con handlers

**Patrones Recomendados (No Implementados):**

- **Arquitectura en Capas:** Routes → Controllers → Services → Repositories → Prisma
- **DTOs:** Validar y transformar datos de entrada/salida
- **Repositorios:** Abstraer acceso a datos
- **Servicios:** Lógica de negocio reutilizable

**Fuente:** Análisis de `backend/src/index.ts`

### Convenciones y Estándares

**Nombres:**

- Archivos: camelCase para TypeScript (ej: `index.ts`, `app.test.ts`)
- Componentes: PascalCase (ej: `App.tsx`)
- Variables: camelCase (convención TypeScript/JavaScript)

**Estructura de Carpetas:**

- Backend: `src/` con subcarpetas planas (solo `tests/`)
- Frontend: `src/` con estructura plana (CRA por defecto)

**Linting:**

- Backend: ESLint configurado pero sin archivo dedicado
- Frontend: ESLint vía `react-app` en `package.json`

**Formateo:**

- Backend: Prettier instalado pero sin configuración
- Frontend: Prettier incluido en `react-scripts`

**Fuente:**

- `backend/package.json:30-34`
- `frontend/package.json:26-30`

### Logging y Observabilidad

**Logging Actual:**

- `console.error(err.stack)` en error handler
- `console.log()` para inicio de servidor

**Niveles:** No estructurado (solo console)

**Formateo:** Texto plano

**Tracing:** No implementado

**Recomendaciones:**

- Instalar Winston o Pino para logging estructurado
- Implementar correlación de requests (request ID)
- Agregar métricas (opcional: Prometheus)

**Fuente:** `backend/src/index.ts:19,25`

### Seguridad

**CORS:** No configurado

- **Problema:** Frontend no puede hacer requests al backend
- **Solución:** Instalar `cors` y configurar orígenes permitidos

**Headers:**

- **Problema:** No hay headers de seguridad (Helmet no instalado)
- **Solución:** Instalar `helmet` y configurar

**Rate Limiting:** No implementado

- **Solución:** Instalar `express-rate-limit`

**Sanitización:** No implementada

- **Solución:** Instalar `express-validator` o `sanitize-html`

**Validación de Inputs:** No implementada

- **Solución:** Usar Zod o Joi para validar schemas

**Manejo de Secretos:**

- **Problema:** Contraseña de DB hardcodeada en `docker-compose.yml`
- **Solución:** Usar variables de entorno y `.env` (no commitear `.env`)

**Fuente:**

- `docker-compose.yml:8`
- `backend/src/index.ts:1-26` (sin CORS, sin Helmet, sin rate limiting)

---

## 10. Preparación para SpecKit / OpenSpec

### SpecKit (Frontend)

#### Tabla de Componentes

| Componente | Ruta archivo           | Props (nombre:tipo\|required=bool\|default) | Estado interno | Dependencias          | Eventos/Callbacks | API usada (endpoint) | Fuente                      |
| ---------- | ---------------------- | ------------------------------------------- | -------------- | --------------------- | ----------------- | -------------------- | --------------------------- |
| `App`      | `frontend/src/App.tsx` | Ninguna                                     | Ninguno        | `logo.svg`, `App.css` | Ninguno           | Ninguna              | `frontend/src/App.tsx:5-24` |

**Notas:**

- Solo existe un componente (`App`)
- No hay props, estado, efectos, ni llamadas a API
- No hay eventos ni callbacks

**Fuente:** `frontend/src/App.tsx:5-24`

#### Flujos de Datos

**Orígenes de Datos:** Ninguno

**Stores Implicados:** Ninguno

**Efectos Laterales:** Ninguno

**Fuente:** Análisis de `frontend/src/**`

#### Contratos de Consumo de API por Componente/Página

**Estado:** No hay consumo de API implementado.

**Contratos Esperados (No Implementados):**

```
TODO: No hay endpoints consumidos desde el frontend.
Búsqueda realizada: frontend/src/** (no se encontraron llamadas fetch/axios)
```

### OpenSpec (Backend)

#### Especificaciones de Endpoints

**Endpoint: GET /**

| Propiedad       | Valor                                                         | Fuente                       |
| --------------- | ------------------------------------------------------------- | ---------------------------- |
| **Path**        | `/`                                                           | `backend/src/index.ts:14`    |
| **Método**      | `GET`                                                         | `backend/src/index.ts:14`    |
| **Descripción** | Endpoint de salud/raíz que responde con mensaje de bienvenida | `backend/src/index.ts:14-16` |
| **Tags**        | `health`, `root`                                              | (inferido)                   |

**Request:**

- **Params:** Ninguno
- **Query:** Ninguno
- **Headers:** Ninguno requerido
- **Body:** Ninguno

**Response:**

- **200 OK:**
  - **Content-Type:** `text/plain` (implícito)
  - **Body:** `"Hola LTI!"`
  - **Ejemplo:**
    ```
    Hola LTI!
    ```

**Fuente:** `backend/src/index.ts:14-16`

#### Modelos de Datos (Traducción de Prisma a OpenAPI)

**Modelo: User**

**OpenAPI Schema:**

```yaml
components:
  schemas:
    User:
      type: object
      required:
        - id
        - email
      properties:
        id:
          type: integer
          format: int32
          description: Identificador único del usuario
          example: 1
        email:
          type: string
          format: email
          description: Email único del usuario
          example: "user@example.com"
        name:
          type: string
          nullable: true
          description: Nombre del usuario (opcional)
          example: "John Doe"
```

**Fuente:** `backend/prisma/schema.prisma:16-20`

#### Autenticación

**Estado:** No implementado.

**Esquema de Seguridad Esperado (No Implementado):**

```
TODO: No hay autenticación implementada.
Búsqueda realizada: backend/src/** (no se encontraron middlewares/auth, rutas/auth)
```

**Recomendación:**

- Implementar JWT Bearer Token
- O cookies con httpOnly
- Documentar en OpenAPI como `securitySchemes`

#### Dependencias entre Módulos

**Grafo de Dependencias (Estado Actual):**

```
┌─────────────────┐
│  index.ts       │
│  ┌───────────┐  │
│  │ express   │  │
│  │ dotenv    │  │
│  │ Prisma    │  │
│  └───────────┘  │
└─────────────────┘
```

**Tabla de Dependencias:**

| Módulo                          | Depende de                   | Tipo          | Fuente                            |
| ------------------------------- | ---------------------------- | ------------- | --------------------------------- |
| `backend/src/index.ts`          | `express`                    | Externa (npm) | `backend/src/index.ts:2`          |
| `backend/src/index.ts`          | `dotenv`                     | Externa (npm) | `backend/src/index.ts:4`          |
| `backend/src/index.ts`          | `@prisma/client`             | Externa (npm) | `backend/src/index.ts:3`          |
| `backend/src/tests/app.test.ts` | `backend/src/index.ts` (app) | Interna       | `backend/src/tests/app.test.ts:2` |
| `backend/src/tests/app.test.ts` | `supertest`                  | Externa (npm) | `backend/src/tests/app.test.ts:1` |

**Fuente:** `backend/src/index.ts:1-4`, `backend/src/tests/app.test.ts:1-2`

---

## 11. Guías de Ejecución y Desarrollo

### Requisitos Previos

**Node.js:**

- **Versión:** No especificada en el proyecto
- **Recomendación:** Node.js 18+ o 20+ (compatible con TypeScript 4.9.5 y Prisma 5.13.0)
- **Verificación:** `node --version`

**Docker:**

- **Versión:** Docker Desktop o Docker Engine (cualquier versión reciente)
- **Propósito:** Ejecutar PostgreSQL
- **Verificación:** `docker --version`

**npm:**

- **Versión:** Incluida con Node.js
- **Verificación:** `npm --version`

**Fuente:** `README.md:36-47`, `docker-compose.yml:1-13`

### Comandos Comunes

#### Instalación

**Backend:**

```bash
cd backend
npm install
```

**Frontend:**

```bash
cd frontend
npm install
```

**Fuente:** `README.md:41-46`

#### Migraciones de Base de Datos

**Generar Prisma Client:**

```bash
cd backend
npm run prisma:generate
```

**Crear y Aplicar Migraciones:**

```bash
cd backend
npx prisma migrate dev --name init
```

**Aplicar Migraciones en Producción:**

```bash
cd backend
npx prisma migrate deploy
```

**Fuente:** `backend/package.json:12`, `backend/prisma/schema.prisma:1-20`

#### Seed de Base de Datos

**Estado:** No configurado.

**TODO:** Configurar seed:

1. Agregar a `backend/package.json`:
   ```json
   "prisma": {
     "seed": "ts-node prisma/seed.ts"
   }
   ```
2. Crear `backend/prisma/seed.ts`
3. Ejecutar: `npx prisma db seed`

**Fuente:** Búsqueda: `seed` en `backend/package.json` (no encontrado)

#### Desarrollo

**Backend (Terminal 1):**

```bash
cd backend
npm run dev
```

**Puerto:** `3010`  
**Hot-reload:** Sí (ts-node-dev)

**Frontend (Terminal 2):**

```bash
cd frontend
npm start
```

**Puerto:** `3000`  
**Hot-reload:** Sí (react-scripts)

**Base de Datos (Terminal 3 o Background):**

```bash
docker-compose up -d
```

**Puerto:** `5432`

**Fuente:** `backend/package.json:8`, `frontend/package.json:21`, `docker-compose.yml:1-13`, `README.md:48-68`

#### Producción

**Backend:**

```bash
cd backend
npm run build
npm start
# O en un comando:
npm run start:prod
```

**Frontend:**

```bash
cd frontend
npm run build
# Servir build/ con servidor estático:
npx serve -s build -l 3000
# O con nginx, Apache, etc.
```

**Fuente:** `backend/package.json:7,9,13`, `frontend/package.json:22`

### Recetas

#### Reset de Base de Datos

**Eliminar y Recrear Contenedor:**

```bash
docker-compose down -v  # -v elimina volúmenes
docker-compose up -d
```

**Resetear Migraciones:**

```bash
cd backend
npx prisma migrate reset  # Elimina DB, aplica migraciones y ejecuta seed (si existe)
```

**Fuente:** `docker-compose.yml:1-13`

#### Regenerar Prisma Client

```bash
cd backend
npm run prisma:generate
# O directamente:
npx prisma generate
```

**Cuándo usar:** Después de modificar `schema.prisma`

**Fuente:** `backend/package.json:12`

#### Build del Frontend

```bash
cd frontend
npm run build
```

**Salida:** Carpeta `frontend/build/` con archivos optimizados y minificados.

**Fuente:** `frontend/package.json:22`

#### Ejecutar Tests

**Backend:**

```bash
cd backend
npm test
```

**Frontend:**

```bash
cd frontend
npm test
```

**Fuente:** `backend/package.json:10`, `frontend/package.json:23`

### Problemas Frecuentes y Soluciones

**Problema: "Cannot find module '@prisma/client'"**

- **Solución:** Ejecutar `npm run prisma:generate` en `backend/`

**Problema: "DATABASE_URL not found"**

- **Solución:** Crear `backend/.env` con `DATABASE_URL=postgresql://LTIdbUser:D1ymf8wyQEGthFR1E9xhCq@localhost:5432/LTIdb`

**Problema: "Port 3010 already in use"**

- **Solución:** Cambiar puerto en `backend/src/index.ts:12` o matar proceso: `lsof -ti:3010 | xargs kill`

**Problema: "Frontend no puede conectar con backend (CORS)"**

- **Solución:** Instalar `cors` y configurar en `backend/src/index.ts`:
  ```typescript
  import cors from "cors";
  app.use(cors({ origin: "http://localhost:3000" }));
  ```

**Problema: "Docker container no inicia"**

- **Solución:** Verificar que Docker esté corriendo: `docker ps`

**Fuente:** Análisis de configuración actual

---

## 12. Backlog de TODOs / Riesgos

### Huecos de Información

| Item                   | Descripción                                  | Ruta(s) de Búsqueda Usada(s)                                      | Acción Requerida                                                  |
| ---------------------- | -------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------ | -------------------------------------------- |
| Variables de entorno   | `.env` mencionado pero no presente           | `**/.env*`, `README.md:13`                                        | Crear `backend/.env` y `.env.example` con `DATABASE_URL` y `PORT` |
| Migraciones Prisma     | No hay carpeta `migrations/`                 | `backend/prisma/migrations/**`                                    | Ejecutar `npx prisma migrate dev --name init`                     |
| Seeds                  | No hay archivo de seed                       | `backend/prisma/seed*`                                            | Crear `backend/prisma/seed.ts` y configurar en `package.json`     |
| Dockerfiles            | No existen Dockerfiles                       | `**/Dockerfile*`                                                  | Crear `Dockerfile` para backend y frontend                        |
| Configuración ESLint   | No hay archivo `.eslintrc.*`                 | `backend/.eslintrc*`, `backend/package.json:30`                   | Crear `.eslintrc.js` o mover configuración a archivo              |
| Configuración Prettier | No hay archivo `.prettierrc`                 | `backend/.prettierrc`, `backend/package.json:34`                  | Crear `.prettierrc` con reglas                                    |
| Swagger/OpenAPI        | Dependencias instaladas pero no configuradas | `backend/package.json:22-23`, `backend/src/**`                    | Configurar Swagger en `backend/src/index.ts`                      |
| Autenticación          | No implementada                              | `backend/src/**/auth*`, `backend/src/**/middleware*`              | Implementar JWT o cookies                                         |
| Rutas estructuradas    | No hay carpeta `routes/`                     | `backend/src/routes/**`                                           | Crear estructura de rutas                                         |
| Controladores          | No hay carpeta `controllers/`                | `backend/src/controllers/**`                                      | Crear controladores separados                                     |
| Servicios              | No hay carpeta `services/`                   | `backend/src/services/**`                                         | Crear servicios de negocio                                        |
| Estado global frontend | No implementado                              | `frontend/src/**/store*`, `frontend/src/**/context*`              | Implementar Context API o Redux/Zustand                           |
| Routing frontend       | No implementado                              | `frontend/src/**/router*`, `frontend/package.json` (react-router) | Instalar y configurar React Router                                |
| Cliente API frontend   | No implementado                              | `frontend/src/**/api*`, `frontend/src/**/client*`                 | Crear cliente HTTP (axios/fetch) con interceptores                |
| Validaciones backend   | No implementadas                             | `backend/package.json` (zod                                       | joi                                                               | express-validator) | Instalar y configurar librería de validación |

### Decisiones Pendientes

1. **Estrategia de Autenticación:** JWT vs Cookies vs Sessions
2. **Librería de Validación:** Zod vs Joi vs express-validator
3. **Estado Global Frontend:** Context API vs Redux vs Zustand
4. **Routing Frontend:** React Router vs Reach Router
5. **Cliente HTTP Frontend:** axios vs fetch nativo
6. **Logging Backend:** Winston vs Pino vs console
7. **Containerización:** Docker Compose completo vs solo DB

### Deudas Técnicas

1. **Seguridad:**
   - Contraseña de DB hardcodeada en `docker-compose.yml:8`
   - No hay CORS configurado
   - No hay headers de seguridad (Helmet)
   - No hay rate limiting
   - No hay validación de inputs

2. **Arquitectura:**
   - Backend monolítico (todo en `index.ts`)
   - Puerto hardcodeado en lugar de variable de entorno
   - Prisma Client inicializado pero no usado
   - No hay manejo de errores estructurado

3. **Testing:**
   - Test de backend desactualizado (`app.test.ts:9` espera "Hello World!" pero código responde "Hola LTI!")
   - Cobertura mínima (solo tests básicos)

4. **Documentación:**
   - Swagger instalado pero no configurado
   - No hay documentación de API
   - README básico, falta información técnica

5. **DevOps:**
   - No hay Dockerfiles
   - No hay CI/CD
   - No hay healthchecks en Docker Compose
   - No hay volúmenes persistentes para DB

### Hardcodes Detectados

| Ubicación                 | Valor Hardcodeado                           | Debería Ser                         | Fuente                    |
| ------------------------- | ------------------------------------------- | ----------------------------------- | ------------------------- | ----- | ------------------------- |
| `backend/src/index.ts:12` | `const port = 3010;`                        | `process.env.PORT                   |                           | 3010` | `backend/src/index.ts:12` |
| `docker-compose.yml:8`    | `POSTGRES_PASSWORD: D1ymf8wyQEGthFR1E9xhCq` | Variable de entorno                 | `docker-compose.yml:8`    |
| `docker-compose.yml:9`    | `POSTGRES_USER: LTIdbUser`                  | Variable de entorno (opcional)      | `docker-compose.yml:9`    |
| `docker-compose.yml:10`   | `POSTGRES_DB: LTIdb`                        | Variable de entorno (opcional)      | `docker-compose.yml:10`   |
| `backend/src/index.ts:15` | `res.send('Hola LTI!');`                    | Constante o i18n (si se implementa) | `backend/src/index.ts:15` |

### Endpoints Sin Tests/Validación

| Endpoint | Tests                         | Validación | Fuente                                                            |
| -------- | ----------------------------- | ---------- | ----------------------------------------------------------------- |
| `GET /`  | Parcial (test desactualizado) | No         | `backend/src/index.ts:14-16`, `backend/src/tests/app.test.ts:6-9` |

**Nota:** El test espera "Hello World!" pero el código responde "Hola LTI!" (`backend/src/tests/app.test.ts:9` vs `backend/src/index.ts:15`)

---

## Conclusión

Este documento técnico proporciona una visión exhaustiva del estado actual del proyecto **LTI - Talent Tracking System**. El sistema se encuentra en una fase muy temprana de desarrollo, con una arquitectura mínima que incluye:

- Backend Express básico con un único endpoint
- Frontend React con template por defecto de CRA
- Esquema Prisma con modelo User básico
- Infraestructura Docker para PostgreSQL

**Principales hallazgos:**

- Falta de estructura arquitectónica (rutas, controladores, servicios)
- Ausencia de autenticación, validaciones y seguridad
- No hay comunicación Frontend ↔ Backend
- Configuraciones hardcodeadas y falta de variables de entorno
- Tests desactualizados y cobertura mínima

Este documento sirve como base para generar **SpecKit** (frontend) y **OpenSpec** (backend) sin necesidad de acceso posterior al código fuente, proporcionando toda la información técnica necesaria para documentar y expandir el sistema.

---

**Generado el:** 2024  
**Versión del Proyecto:** 0.0.0.001  
**Última Actualización del Código Analizado:** Basado en commit actual de la rama `solved-amo`
