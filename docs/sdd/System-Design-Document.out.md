# LTI Talent Tracking System - SDD

Versión: 0.0.0.001

## 4. API Design (OpenSpec)

### Endpoints detectados

- **GET /** — tags: health

### OpenAPI (resumen)

- Version: 0.0.0.001
- Title: LTI Talent Tracking System API
- Tags: users, auth, health

> El documento completo está en `specs/openspec/openapi.yaml`.


## 6. UI Components (SpecKit)

### Componentes detectados

- **App** — file: `frontend/src/App.tsx`, props: 0, apiCalls: 0
- **index** — file: `frontend/src/index.tsx`, props: 0, apiCalls: 0
- **react-app-env.d** — file: `frontend/src/react-app-env.d.ts`, props: 0, apiCalls: 0
- **reportWebVitals** — file: `frontend/src/reportWebVitals.ts`, props: 0, apiCalls: 0
- **setupTests** — file: `frontend/src/setupTests.ts`, props: 0, apiCalls: 0
- **App.test** — file: `frontend/src/tests/App.test.tsx`, props: 0, apiCalls: 0

### Flujos de datos

- Actual: No API communication implemented
- Planificado:
  - **userManagement**: Components → API Client → Express → Prisma → PostgreSQL

### Routing

- Actual: No routing implemented
- Rutas planificadas: /, /users, /login, /dashboard


## 8. Data Models

Se generaron a partir de `schema.prisma`.

### User

| Campo | Tipo | Requerido | Descripción |
|------|------|-----------|-------------|
| id | Int | Sí |  |
| email | String | Sí |  |
| name | String | No |  |



## 10. System Architecture

```mermaid
flowchart LR
  UI[React Components] --> API[Express Controllers]
  API --> ORM[Prisma]
  ORM --> DB[(PostgreSQL)]
  subgraph Planned
    AUTH[Auth Service (TODO)]
  end
  UI -->|future| AUTH
```

Notas:

Este diagrama se actualiza manualmente por ahora; el pipeline lo mantiene en esta sección.

