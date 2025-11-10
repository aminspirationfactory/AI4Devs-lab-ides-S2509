# LTI Talent Tracking System - System Design Document

*Generado automáticamente con Spec-Kit + OpenSpec*

**Versión:** 0.0.0.001  
**Última actualización:** 2025-11-10T05:46:59.506Z

---

## 📋 Tabla de Contenidos

1. [Backend API Specification (OpenSpec)](#backend-api-specification-openspec)
2. [Frontend Component Specification (Spec-Kit)](#frontend-component-specification-speckit)
3. [Arquitectura del Sistema](#arquitectura-del-sistema)
4. [Estado Actual del Proyecto](#estado-actual-del-proyecto)
5. [Especificaciones Técnicas](#especificaciones-técnicas)

---

## Backend API Specification (OpenSpec)

### OpenAPI 3.0.3 Specification

```yaml
openapi: 3.0.3
info:
  title: LTI Talent Tracking System API
  version: 0.0.0.001
  description: SDD Backend Specification - Auto-generated from Express + Prisma
servers:
  - url: http://localhost:3010
    description: Development server
paths:
  /:
    get:
      summary: Endpoint GET /
      description: Auto-generated from index.ts
      responses:
        '200':
          description: Successful response
          content:
            text/plain:
              schema:
                type: string
                example: Hola LTI!
        '500':
          description: Server error
components:
  schemas:
    User:
      type: object
      properties:
        id:
          type: integer
          description: Primary key
        email:
          type: string
        name:
          type: string
      required:
        - email

```

### Resumen de Endpoints

- **GET** `/` - Endpoint GET /


### Modelos de Datos (Prisma)

- *Modelos extraídos desde Prisma schema*

---

## Frontend Component Specification (Spec-Kit)

### Especificación de Componentes

```json
{
  "project": {
    "name": "LTI Talent Tracking System Frontend",
    "version": "0.0.0.001"
  },
  "generatedAt": "2025-11-10T05:46:59.502Z",
  "components": [
    {
      "name": "root",
      "file": "frontend/src/index.tsx",
      "type": "class",
      "dependencies": [
        {
          "source": "react",
          "type": "framework"
        },
        {
          "source": "react-dom/client",
          "type": "framework"
        },
        {
          "source": "./index.css",
          "type": "local"
        },
        {
          "source": "./App",
          "type": "local"
        },
        {
          "source": "./reportWebVitals",
          "type": "local"
        }
      ],
      "hasTests": false
    },
    {
      "name": "App",
      "file": "frontend/src/App.tsx",
      "type": "class",
      "dependencies": [
        {
          "source": "react",
          "type": "framework"
        },
        {
          "source": "./logo.svg",
          "type": "local"
        },
        {
          "source": "./App.css",
          "type": "local"
        }
      ],
      "hasTests": false
    },
    {
      "name": "linkElement",
      "file": "frontend/src/tests/App.test.tsx",
      "type": "class",
      "dependencies": [
        {
          "source": "react",
          "type": "framework"
        },
        {
          "source": "@testing-library/react",
          "type": "scoped-package"
        },
        {
          "source": "../App",
          "type": "local"
        }
      ],
      "hasTests": false
    }
  ],
  "apiContracts": [],
  "dependencies": [],
  "coverage": {
    "components": 3,
    "componentsWithProps": 0,
    "componentsWithState": 0,
    "componentsWithTests": 0,
    "apiContracts": 0
  }
}
```

### Resumen de Componentes

- **root** (`index.tsx`)
  - Tipo: class
- **App** (`App.tsx`)
  - Tipo: class
- **linkElement** (`App.test.tsx`)
  - Tipo: class


### Contratos de API

- *No hay contratos de API documentados aún*

---

## Arquitectura del Sistema

### Diagrama de Arquitectura

```
┌─────────────────┐         ┌─────────────────┐
│   Frontend      │         │    Backend      │
│   (React)       │◄───────►│   (Express)     │
│                 │  HTTP   │                 │
│  Spec-Kit       │         │   OpenSpec     │
└─────────────────┘         └────────┬────────┘
                                     │
                                     ▼
                            ┌─────────────────┐
                            │   PostgreSQL    │
                            │   (Prisma)      │
                            └─────────────────┘
```

### Flujo de Datos

1. **Frontend (React)** → Componentes funcionales con TypeScript
2. **Backend (Express)** → API RESTful con TypeScript
3. **Database (PostgreSQL)** → Modelos gestionados con Prisma
4. **Documentación** → Generada automáticamente desde código

---

## Estado Actual del Proyecto

### Backend

- ✅ **Framework:** Express + TypeScript
- ✅ **ORM:** Prisma
- ✅ **Database:** PostgreSQL (Docker)
- ✅ **Endpoints:** GET / (implementado)
- ⏳ **Autenticación:** Por implementar
- ⏳ **Validación:** Por implementar
- ⏳ **Middleware:** Por implementar

### Frontend

- ✅ **Framework:** React + TypeScript (CRA)
- ✅ **Componentes:** App (básico)
- ⏳ **Estado Global:** Por implementar
- ⏳ **Routing:** Por implementar
- ⏳ **API Client:** Por implementar
- ⏳ **UI Components:** Por implementar

### Modelos de Datos

- ✅ **User Model:** Definido en Prisma
  - id: Int (PK, autoincrement)
  - email: String (unique)
  - name: String? (opcional)

---

## Especificaciones Técnicas

### Stack Tecnológico

| Capa | Tecnología | Versión |
|------|-----------|---------|
| Frontend | React | 18.3.1 |
| Frontend | TypeScript | 4.9.5 |
| Backend | Express | 4.19.2 |
| Backend | TypeScript | 4.9.5 |
| Database | PostgreSQL | Latest |
| ORM | Prisma | 5.13.0 |
| Documentación | OpenAPI | 3.0.3 |

### Estándares y Convenciones

- **API:** RESTful (OpenAPI 3.0.3)
- **Componentes:** React Functional Components
- **Tipado:** TypeScript estricto
- **Código:** ESLint + Prettier
- **Testing:** Jest

### Próximos Pasos

1. Implementar autenticación JWT
2. Crear endpoints CRUD para User
3. Implementar routing en frontend (React Router)
4. Crear componentes UI reutilizables
5. Implementar estado global (Context API / Redux)
6. Agregar validación de datos (Zod / Yup)
7. Implementar tests unitarios y de integración

---

## Trazabilidad Código → Documentación

Este documento se genera automáticamente desde el código fuente. Cada cambio en:

- `backend/src/**/*` → Regenera OpenSpec
- `frontend/src/**/*` → Regenera Spec-Kit
- `backend/prisma/schema.prisma` → Regenera ambos

**Comando para regenerar:** `npm run sdd:generate`

---

*Documentación generada el: 2025-11-10T05:46:59.508Z*  
*Sistema de generación: Spec-Kit (GitHub) + OpenSpec (Fission-AI)*
