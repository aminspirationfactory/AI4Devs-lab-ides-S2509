# Plan de Refactorización: Integración SpecKit + OpenSpec

## Objetivo

Integrar los frameworks oficiales:

- **SpecKit** (https://github.com/github/spec-kit) - Toolkit para Spec-Driven Development
- **OpenSpec** (https://github.com/Fission-AI/OpenSpec) - Framework de especificaciones para asistentes de IA

Manteniendo la funcionalidad actual del sistema SpecDD pero usando los estándares y herramientas oficiales.

## Estado Actual

- Sistema SpecDD custom implementado
- Generación automática de OpenAPI desde Express + Prisma
- Generación automática de SpecKit (JSON) desde componentes React
- Scripts de parsing y generación propios
- Plantillas Handlebars para SDD

## Plan de Integración

### Fase 1: Instalación y Configuración

1. **Instalar SpecKit (specify-cli)**

   ```bash
   uv tool install specify-cli --from git+https://github.com/github/spec-kit.git
   ```

2. **Instalar OpenSpec**

   ```bash
   npm install -g @fission-ai/openspec@latest
   # O como dependencia local
   npm install --save-dev @fission-ai/openspec
   ```

3. **Inicializar estructura SpecKit**
   ```bash
   specify init lti-talent-tracking --ai copilot
   ```

### Fase 2: Migración de Especificaciones

1. **Migrar OpenAPI actual a formato OpenSpec**
   - Convertir `specs/openspec/openapi.yaml` al formato OpenSpec
   - Mantener compatibilidad con OpenAPI 3.0.3

2. **Migrar SpecKit JSON a estructura SpecKit oficial**
   - Adaptar `specs/speckit/ui-spec.json` a la estructura de SpecKit
   - Usar comandos `/speckit.*` si es necesario

### Fase 3: Adaptación de Scripts

1. **Actualizar scripts de generación**
   - Integrar `specify-cli` en lugar de scripts custom
   - Usar herramientas de OpenSpec para validación y generación
   - Mantener hooks de Husky para automatización

2. **Actualizar plantillas**
   - Adaptar plantillas Handlebars si es necesario
   - Usar templates de SpecKit si están disponibles

### Fase 4: Validación y Testing

1. Verificar que la generación automática sigue funcionando
2. Validar que las especificaciones son compatibles
3. Probar comandos de SpecKit (`/speckit.plan`, `/speckit.tasks`, etc.)
4. Verificar integración con OpenSpec

## Estructura Esperada Post-Refactor

```
.
├── memory/
│   └── constitution.md          # SpecKit constitution
├── specs/
│   ├── 001-*                    # Especificaciones SpecKit
│   │   ├── contracts/
│   │   │   └── api-spec.json    # OpenSpec format
│   │   ├── data-model.md
│   │   ├── plan.md
│   │   ├── spec.md
│   │   └── tasks.md
│   └── openspec/                # OpenSpec specifications
│       └── *.openspec.yaml
├── scripts/
│   └── (scripts adaptados o reemplazados por specify-cli)
└── docs/
    └── sdd/
        └── System-Design-Document.out.md
```

## Consideraciones

- Mantener compatibilidad con el sistema actual durante la transición
- Documentar cambios y nuevas funcionalidades
- Actualizar `.cursorrules` con nuevos comandos
- Actualizar README con instrucciones de uso
