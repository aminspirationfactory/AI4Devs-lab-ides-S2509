# Data Model - Baseline System State

**Versión:** 0.0.0.001  
**Fecha:** 2024

---

## Resumen

Este documento describe el modelo de datos actual del sistema LTI Talent Tracking System. El modelo está definido en Prisma pero actualmente no se utiliza en ningún endpoint del backend.

---

## Modelos de Datos

### User

**Ubicación:** `backend/prisma/schema.prisma:16-20`

**Descripción:** Modelo básico de usuario del sistema. Actualmente solo contiene información básica de identificación.

**Esquema Prisma:**

```prisma
model User {
  id    Int     @id @default(autoincrement())
  email String  @unique
  name  String?
}
```

**Campos:**

| Campo   | Tipo      | Requerido | Descripción                     | Constraints                 |
| ------- | --------- | --------- | ------------------------------- | --------------------------- |
| `id`    | `Int`     | Sí        | Identificador único del usuario | Primary Key, Auto-increment |
| `email` | `String`  | Sí        | Email único del usuario         | Unique                      |
| `name`  | `String?` | No        | Nombre del usuario (opcional)   | Nullable                    |

**Índices:**

- Primary Key: `id`
- Unique: `email`

**Relaciones:** Ninguna

**Estado de Uso:**

- ✅ Definido en Prisma
- ❌ No utilizado en código actual
- ❌ No hay endpoints que lo consuman
- ❌ No hay migraciones aplicadas

**Mapeo a OpenAPI:**

```yaml
User:
  type: object
  required:
    - id
    - email
  properties:
    id:
      type: integer
      format: int32
      description: Identificador único del usuario (autoincremental)
    email:
      type: string
      format: email
      description: Email único del usuario
    name:
      type: string
      nullable: true
      description: Nombre del usuario (opcional)
```

---

## Estado de la Base de Datos

### Migraciones

**Estado:** No ejecutadas

**Carpeta:** `backend/prisma/migrations/` no existe

**Comando para crear migración inicial:**

```bash
cd backend
npx prisma migrate dev --name init
```

### Seeds

**Estado:** No configurado

**Archivo:** No existe `backend/prisma/seed.ts`

**Configuración requerida en `backend/package.json`:**

```json
{
  "prisma": {
    "seed": "ts-node prisma/seed.ts"
  }
}
```

---

## Modelos Futuros (Planificados)

Basado en el nombre del proyecto "Talent Tracking System", se esperan los siguientes modelos:

### Talent (Candidatos)

- Información de candidatos
- Historial de aplicaciones
- Skills y competencias

### Jobs (Posiciones)

- Descripción de puestos
- Requisitos
- Estado (abierto/cerrado)

### Pipelines (Procesos de Selección)

- Etapas del proceso
- Candidatos en cada etapa
- Transiciones de estado

### Matches (Coincidencias)

- Relación entre Talent y Jobs
- Score de coincidencia
- Estado de match

**Nota:** Estos modelos no están implementados actualmente.

---

## Relaciones Esperadas

```
User
  │
  ├─── (1:N) ───> Talent (futuro)
  │
  └─── (1:N) ───> Jobs (futuro)

Talent (futuro)
  │
  ├─── (N:M) ───> Jobs (futuro) [a través de Matches]
  │
  └─── (1:N) ───> Pipeline (futuro)

Jobs (futuro)
  │
  ├─── (1:N) ───> Pipeline (futuro)
  │
  └─── (N:M) ───> Talent (futuro) [a través de Matches]
```

---

## Validaciones

### User

**Email:**

- Debe ser un email válido
- Debe ser único en la base de datos
- No puede ser null

**Name:**

- Opcional
- Si se proporciona, debe ser string no vacío

**Nota:** Estas validaciones no están implementadas actualmente en el código.

---

## Referencias

- **Prisma Schema:** `backend/prisma/schema.prisma`
- **Documento Técnico:** `docs/LTI-Talent-Tracking-System-Technical-Discovery.md`

---

**Versión:** 0.0.0.001  
**Última Actualización:** 2024
