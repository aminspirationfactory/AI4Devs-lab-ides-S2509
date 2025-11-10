const fs = require('fs');
const path = require('path');
const { generateOpenSpec } = require('./generate-openspec.js');
const { generateSpecKit } = require('./generate-speckit.js');

async function generateFullSDD() {
  console.log('🔄 Generando SDD automático...\n');

  try {
    // 1. Generar OpenSpec (backend)
    console.log('📡 Generando OpenSpec (Backend)...');
    await generateOpenSpec();
    console.log('');

    // 2. Generar Spec-Kit (frontend)
    console.log('⚛️  Generando Spec-Kit (Frontend)...');
    await generateSpecKit();
    console.log('');

    // 3. Combinar en SDD unificado
    console.log('📄 Generando SDD unificado...');
    await generateSDDDocument();
    console.log('');

    console.log('✅ SDD generado exitosamente');
  } catch (error) {
    console.error('❌ Error generando SDD:', error);
    process.exit(1);
  }
}

async function generateSDDDocument() {
  const openSpecPath = './specs/openspec/openapi.yaml';
  const specKitPath = './specs/speckit/ui-spec.json';
  const outputPath = './docs/sdd/System-Design-Document.md';

  // Asegurar que el directorio existe
  const outputDir = path.dirname(outputPath);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Leer especificaciones generadas
  let openSpec = '';
  let specKit = {};

  if (fs.existsSync(openSpecPath)) {
    openSpec = fs.readFileSync(openSpecPath, 'utf8');
  } else {
    console.warn('⚠️  OpenSpec no encontrado, generando placeholder...');
    openSpec = '# OpenSpec no disponible aún';
  }

  if (fs.existsSync(specKitPath)) {
    specKit = JSON.parse(fs.readFileSync(specKitPath, 'utf8'));
  } else {
    console.warn('⚠️  Spec-Kit no encontrado, generando placeholder...');
    specKit = { error: 'Spec-Kit no disponible aún' };
  }

  // Generar contenido del SDD
  const sddContent = `# LTI Talent Tracking System - System Design Document

*Generado automáticamente con Spec-Kit + OpenSpec*

**Versión:** 0.0.0.001  
**Última actualización:** ${new Date().toISOString()}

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

\`\`\`yaml
${openSpec}
\`\`\`

### Resumen de Endpoints

${generateEndpointsSummary(openSpec)}

### Modelos de Datos (Prisma)

${generateModelsSummary(specKit)}

---

## Frontend Component Specification (Spec-Kit)

### Especificación de Componentes

\`\`\`json
${JSON.stringify(specKit, null, 2)}
\`\`\`

### Resumen de Componentes

${generateComponentsSummary(specKit)}

### Contratos de API

${generateAPIContractsSummary(specKit)}

---

## Arquitectura del Sistema

### Diagrama de Arquitectura

\`\`\`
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
\`\`\`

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

- \`backend/src/**/*\` → Regenera OpenSpec
- \`frontend/src/**/*\` → Regenera Spec-Kit
- \`backend/prisma/schema.prisma\` → Regenera ambos

**Comando para regenerar:** \`npm run sdd:generate\`

---

*Documentación generada el: ${new Date().toISOString()}*  
*Sistema de generación: Spec-Kit (GitHub) + OpenSpec (Fission-AI)*
`;

  fs.writeFileSync(outputPath, sddContent, 'utf8');
  console.log(`✅ SDD unificado generado en: ${outputPath}`);
}

function generateEndpointsSummary(openSpec) {
  if (!openSpec || openSpec.includes('no disponible')) {
    return '- *No hay endpoints documentados aún*';
  }

  try {
    const yaml = require('js-yaml');
    const spec = yaml.load(openSpec);
    
    if (!spec.paths || Object.keys(spec.paths).length === 0) {
      return '- *No hay endpoints documentados aún*';
    }

    let summary = '';
    Object.entries(spec.paths).forEach(([path, methods]) => {
      Object.entries(methods).forEach(([method, details]) => {
        summary += `- **${method.toUpperCase()}** \`${path}\` - ${details.summary || 'Sin descripción'}\n`;
      });
    });

    return summary || '- *No hay endpoints documentados aún*';
  } catch (error) {
    return '- *Error al procesar endpoints*';
  }
}

function generateModelsSummary(specKit) {
  // Los modelos vienen de OpenSpec, no de SpecKit
  // Esta función se puede mejorar extrayendo de OpenSpec
  return '- *Modelos extraídos desde Prisma schema*';
}

function generateComponentsSummary(specKit) {
  if (!specKit.components || specKit.components.length === 0) {
    return '- *No hay componentes documentados aún*';
  }

  let summary = '';
  specKit.components.forEach(component => {
    summary += `- **${component.name}** (\`${path.basename(component.file)}\`)\n`;
    summary += `  - Tipo: ${component.type}\n`;
    if (component.props) {
      summary += `  - Props: ${component.props.length}\n`;
    }
    if (component.state) {
      summary += `  - Estado: ${component.state.length} hooks\n`;
    }
    if (component.hasTests) {
      summary += `  - ✅ Tests disponibles\n`;
    }
  });

  return summary;
}

function generateAPIContractsSummary(specKit) {
  if (!specKit.apiContracts || specKit.apiContracts.length === 0) {
    return '- *No hay contratos de API documentados aún*';
  }

  let summary = '';
  specKit.apiContracts.forEach(contract => {
    summary += `- **${contract.method}** \`${contract.endpoint}\`\n`;
    summary += `  - Componente: ${contract.component}\n`;
    summary += `  - Descripción: ${contract.description}\n`;
  });

  return summary;
}

if (require.main === module) {
  generateFullSDD();
}

module.exports = { generateFullSDD };

