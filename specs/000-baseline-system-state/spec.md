# Spec 000: Baseline System State - LTI Talent Tracking System

**Versión:** 0.0.0.001  
**Fecha:** 2024  
**Estado:** Baseline (Estado Actual del Sistema)

---

## 1. Resumen Ejecutivo

Este documento especifica el estado actual (baseline) del sistema **LTI Talent Tracking System** antes de implementar nuevas funcionalidades. Documenta toda la arquitectura, componentes, endpoints y modelos existentes para servir como punto de partida para desarrollo futuro.

**Propósito:** Establecer una línea base completa del sistema que permita:

- Trazabilidad de cambios futuros
- Documentación completa del estado actual
- Base para especificaciones de nuevas features
- Referencia para arquitectura y decisiones técnicas

---

## 2. Contexto del Sistema

### 2.1 Propósito del Sistema

El **LTI Talent Tracking System** es una aplicación full-stack diseñada para gestionar y rastrear talento. Actualmente se encuentra en fase inicial de desarrollo, proporcionando una base arquitectónica con React en el frontend y Express + TypeScript + Prisma en el backend.

### 2.2 Stack Tecnológico

#### Backend

- **Runtime:** Node.js
- **Framework:** Express ^4.19.2
- **Lenguaje:** TypeScript ^4.9.5
- **ORM:** Prisma ^5.13.0
- **Base de Datos:** PostgreSQL (Docker)

#### Frontend

- **Framework:** React ^18.3.1
- **Build Tool:** Create React App (react-scripts 5.0.1)
- **Lenguaje:** TypeScript ^4.9.5

#### Infraestructura

- **Base de Datos:** PostgreSQL (latest) en Docker
- **Containerización:** Docker Compose

### 2.3 Estado de Desarrollo

**Fase Actual:** Fase inicial - MVP básico

**Implementado:**

- Backend Express con endpoint de salud
- Frontend React con template básico
- Esquema Prisma con modelo User
- Infraestructura Docker para PostgreSQL

**No Implementado:**

- Autenticación y autorización
- CRUD completo de entidades
- Rutas estructuradas
- Comunicación Frontend ↔ Backend
- Estado global en frontend
- Routing en frontend
- Validaciones de entrada
- Middlewares de seguridad

---

## 3. Arquitectura Actual

### 3.1 Diagrama de Alto Nivel

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENTE (Browser)                      │
│  ┌───────────────────────────────────────────────────┐   │
│  │  Frontend React (CRA)                             │   │
│  │  - Puerto: 3000 (dev)                             │   │
│  │  - Estado: Ninguno                                 │   │
│  │  - Routing: Ninguno                                │   │
│  └───────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                          │
                          │ (NO IMPLEMENTADO)
                          │ HTTP/HTTPS
                          ▼
┌─────────────────────────────────────────────────────────┐
│              Backend Express + TypeScript                 │
│  ┌───────────────────────────────────────────────────┐   │
│  │  - Puerto: 3010 (hardcodeado)                     │   │
│  │  - Endpoints: GET /                              │   │
│  │  - Sin CORS, sin Auth, sin Validación             │   │
│  └───────────────────────────────────────────────────┘   │
│                          │                                │
│                          │ Prisma Client                   │
│                          ▼                                │
└─────────────────────────────────────────────────────────┘
                          │
                          │ DATABASE_URL
                          ▼
┌─────────────────────────────────────────────────────────┐
│            PostgreSQL (Docker Container)                  │
│  ┌───────────────────────────────────────────────────┐   │
│  │  - Puerto: 5432                                    │   │
│  │  - Usuario: LTIdbUser                              │   │
│  │  - DB: LTIdb                                        │   │
│  │  - Esquema: User (id, email, name)                 │   │
│  └───────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### 3.2 Estructura de Directorios

```
AI4Devs-lab-ides-S2509/
├── backend/
│   ├── src/
│   │   ├── index.ts              # Punto de entrada único
│   │   └── tests/
│   │       ├── app.test.js
│   │       └── app.test.ts
│   ├── prisma/
│   │   └── schema.prisma        # Esquema de base de datos
│   ├── package.json
│   ├── tsconfig.json
│   └── jest.config.js
├── frontend/
│   ├── src/
│   │   ├── index.tsx            # Bootstrap React
│   │   ├── App.tsx              # Componente principal
│   │   └── tests/
│   │       └── App.test.tsx
│   ├── public/
│   ├── package.json
│   └── tsconfig.json
├── docker-compose.yml           # Configuración PostgreSQL
└── docs/
    └── LTI-Talent-Tracking-System-Technical-Discovery.md
```

---

## 4. Backend - Estado Actual

### 4.1 Endpoints Implementados

#### GET /

**Descripción:** Endpoint de salud/raíz que responde con mensaje de bienvenida

**Ubicación:** `backend/src/index.ts:14-16`

**Especificación:**

- **Método:** GET
- **Path:** `/`
- **Auth requerida:** No
- **Request:**
  - Params: Ninguno
  - Query: Ninguno
  - Headers: Ninguno requerido
  - Body: Ninguno
- **Response:**
  - **200 OK**
    - Content-Type: `text/plain`
    - Body: `"Hola LTI!"`

**Código:**

```typescript
app.get("/", (req, res) => {
  res.send("Hola LTI!");
});
```

### 4.2 Modelos de Datos (Prisma)

#### Modelo: User

**Ubicación:** `backend/prisma/schema.prisma:16-20`

**Esquema:**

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

**Estado:** Modelo definido pero no utilizado en código actual

### 4.3 Middlewares

#### Error Handler

**Ubicación:** `backend/src/index.ts:18-22`

**Implementación:**

```typescript
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.type("text/plain");
  res.status(500).send("Something broke!");
});
```

**Comportamiento:**

- Captura errores no manejados
- Loggea error a consola
- Responde con 500 y texto plano

**Problemas:**

- No diferencia tipos de error
- No estructura respuestas
- No loggea información de request

### 4.4 Configuración

#### Variables de Entorno

- `DATABASE_URL`: Requerida pero archivo `.env` no presente en repo
- `PORT`: No usado (hardcodeado a 3010)

#### Puerto

- Hardcodeado: `3010`
- Debería usar: `process.env.PORT || 3010`

---

## 5. Frontend - Estado Actual

### 5.1 Componentes

#### App Component

**Ubicación:** `frontend/src/App.tsx`

**Tipo:** Componente funcional

**Props:** Ninguna

**Estado:** Ninguno

**Efectos:** Ninguno

**Contenido:** Template por defecto de Create React App

**Dependencias:**

- `logo.svg`
- `App.css`

**Código:**

```typescript
function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>Edit <code>src/App.tsx</code> and save to reload.</p>
        <a className="App-link" href="https://reactjs.org" target="_blank" rel="noopener noreferrer">
          Learn React
        </a>
      </header>
    </div>
  );
}
```

### 5.2 Estado Global

**Estado:** No implementado

**Librerías:** Ninguna (Redux, Zustand, Context API no configurado)

### 5.3 Routing

**Estado:** No implementado

**Librerías:** Ninguna (React Router no presente)

### 5.4 Comunicación con API

**Estado:** No implementado

**Cliente HTTP:** No existe

**Librerías:** Ninguna (axios, fetch no usado)

### 5.5 Estilos

**Sistema:** CSS plano (sin módulos, sin CSS-in-JS)

**Archivos:**

- `App.css`: Estilos para componente App
- `index.css`: Estilos globales

---

## 6. Base de Datos

### 6.1 PostgreSQL

**Configuración:** Docker Compose

**Puerto:** 5432

**Credenciales:**

- Usuario: `LTIdbUser`
- Contraseña: `D1ymf8wyQEGthFR1E9xhCq` (hardcodeada - riesgo de seguridad)
- Base de datos: `LTIdb`

**Problemas:**

- Contraseña hardcodeada en `docker-compose.yml`
- No hay volúmenes persistentes
- No hay healthchecks

### 6.2 Migraciones

**Estado:** No ejecutadas

**Carpeta:** `backend/prisma/migrations/` no existe

**Comando para crear:** `npx prisma migrate dev --name init` (no ejecutado)

### 6.3 Seeds

**Estado:** No configurado

**Archivo:** No existe `backend/prisma/seed.ts`

---

## 7. Flujos Actuales

### 7.1 Único Flujo Implementado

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

### 7.2 Flujos No Implementados

- Autenticación
- CRUD de entidades
- Comunicación Frontend ↔ Backend
- Gestión de estado
- Routing

---

## 8. Testing

### 8.1 Backend Tests

**Ubicación:** `backend/src/tests/app.test.ts`

**Estado:** Desactualizado

**Problema:** Test espera "Hello World!" pero código responde "Hola LTI!"

**Cobertura:** Mínima (solo test básico)

### 8.2 Frontend Tests

**Ubicación:** `frontend/src/tests/App.test.tsx`

**Estado:** Básico

**Cobertura:** Solo verifica renderizado

---

## 9. Seguridad

### 9.1 Problemas Críticos

1. **CORS:** No configurado (frontend no puede comunicarse con backend)
2. **Headers de Seguridad:** No implementados (Helmet no instalado)
3. **Rate Limiting:** No implementado
4. **Validación de Inputs:** No implementada
5. **Autenticación:** No implementada
6. **Contraseña DB:** Hardcodeada en `docker-compose.yml`

---

## 10. Deudas Técnicas

### 10.1 Arquitectura

- Backend monolítico (todo en `index.ts`)
- No hay separación de responsabilidades
- No hay estructura de rutas/controladores/servicios
- Puerto hardcodeado
- Prisma Client inicializado pero no usado

### 10.2 Configuración

- Variables de entorno no documentadas
- No hay `.env.example`
- No hay Dockerfiles para backend/frontend

### 10.3 Documentación

- Swagger instalado pero no configurado
- No hay documentación de API
- README básico

---

## 11. Preparación para Cambios Futuros

### 11.1 Estructura Esperada

**Backend:**

```
backend/src/
├── routes/
│   ├── index.ts
│   ├── users.ts
│   └── auth.ts
├── controllers/
│   ├── UserController.ts
│   └── AuthController.ts
├── services/
│   ├── UserService.ts
│   └── AuthService.ts
├── middlewares/
│   ├── auth.ts
│   └── validation.ts
└── index.ts
```

**Frontend:**

```
frontend/src/
├── components/
├── pages/
├── context/
├── api/
└── App.tsx
```

### 11.2 Funcionalidades Planificadas

- Autenticación y autorización
- CRUD completo de entidades (User, Talent, Jobs, etc.)
- Comunicación Frontend ↔ Backend
- Estado global (Context API o Redux)
- Routing (React Router)
- Validaciones
- Middlewares de seguridad

---

## 12. Referencias

- **Documento Técnico Completo:** `docs/LTI-Talent-Tracking-System-Technical-Discovery.md`
- **Backend Entry Point:** `backend/src/index.ts`
- **Frontend Entry Point:** `frontend/src/index.tsx`
- **Prisma Schema:** `backend/prisma/schema.prisma`
- **Docker Compose:** `docker-compose.yml`

---

**Versión:** 0.0.0.001  
**Última Actualización:** 2024  
**Estado:** Baseline establecido
