# System Design Document (SDD) - Generación Automática

Este directorio contiene el **System Design Document (SDD)** generado automáticamente mediante el pipeline SpecDD implementado con **Spec-Kit** y **OpenSpec**.

## 📋 Contenido

- **System-Design-Document.md**: Documento principal unificado que combina:
  - Especificación OpenAPI del backend (OpenSpec)
  - Especificación de componentes React (Spec-Kit)
  - Arquitectura del sistema
  - Estado actual del proyecto

## 🔄 Generación Automática

El SDD se regenera automáticamente cuando cambias:

- **Backend:** Cualquier archivo en `backend/src/**/*`
- **Frontend:** Cualquier archivo en `frontend/src/**/*`
- **Schema:** `backend/prisma/schema.prisma`

### Comandos Disponibles

```bash
# Generar SDD completo
npm run sdd:generate

# Generar solo OpenSpec (backend)
npm run openspec:generate

# Generar solo Spec-Kit (frontend)
npm run speckit:generate

# Validar especificaciones
npm run sdd:validate

# Modo watch (regenera automáticamente en cambios)
npm run sdd:watch

# Generar y servir documentación
npm run sdd:serve
```

## 📁 Estructura de Archivos Generados

```
docs/sdd/
├── System-Design-Document.md    # SDD unificado
└── README.md                    # Este archivo

specs/
├── openspec/
│   └── openapi.yaml             # Especificación OpenAPI del backend
└── speckit/
    └── ui-spec.json             # Especificación de componentes React
```

## ✅ Validación

El sistema incluye validadores que verifican:

- **OpenSpec:**
  - ✅ Cobertura del 100% de rutas Express
  - ✅ Cobertura del 100% de modelos Prisma
  - ✅ Esquemas válidos según OpenAPI 3.0.3

- **Spec-Kit:**
  - ✅ Cobertura del 100% de componentes React
  - ✅ Consistencia de props y estado
  - ✅ Trazabilidad de archivos

## 🎯 Flujo de Trabajo SpecDD

1. **Desarrollo:** Escribes código en backend/frontend
2. **Detección:** El sistema detecta cambios automáticamente
3. **Extracción:** OpenSpec y Spec-Kit analizan el código
4. **Generación:** Se generan las especificaciones actualizadas
5. **Validación:** Se verifica la cobertura y consistencia
6. **SDD:** Se combina todo en el documento unificado

## 📊 Métricas de Cobertura

El sistema reporta:

- **Rutas API documentadas:** X/Y (100%)
- **Modelos Prisma documentados:** X/Y (100%)
- **Componentes React documentados:** X/Y (100%)
- **Componentes con props:** X/Y
- **Componentes con estado:** X/Y
- **Componentes con tests:** X/Y

## 🔧 Configuración

Los generadores se configuran mediante:

- `openspec.config.js` - Configuración de OpenSpec
- `speckit.config.js` - Configuración de Spec-Kit

## 📝 Notas

- El SDD se regenera automáticamente en cada cambio de código
- Las especificaciones están siempre sincronizadas con el código
- La documentación es "viva" y refleja el estado actual del proyecto
- Los validadores aseguran calidad y cobertura completa

---

*Última actualización: Generada automáticamente con cada ejecución de `npm run sdd:generate`*

