const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const { glob } = require('glob');

class OpenSpecValidator {
  constructor() {
    this.errors = [];
    this.warnings = [];
  }

  async validate(specPath) {
    console.log('🔍 Validando OpenSpec...\n');

    if (!fs.existsSync(specPath)) {
      this.errors.push(`OpenSpec no encontrado en: ${specPath}`);
      return this.getResult();
    }

    try {
      const specContent = fs.readFileSync(specPath, 'utf8');
      const spec = yaml.load(specContent);

      // Validar estructura básica
      this.validateStructure(spec);

      // Validar que todas las rutas de Express estén documentadas
      await this.validateRouteCoverage(spec);

      // Validar que todos los modelos de Prisma estén documentados
      await this.validateModelCoverage(spec);

      // Validar esquemas
      this.validateSchemas(spec);

    } catch (error) {
      this.errors.push(`Error al parsear OpenSpec: ${error.message}`);
    }

    return this.getResult();
  }

  validateStructure(spec) {
    if (!spec.openapi) {
      this.errors.push('Falta campo "openapi"');
    }

    if (!spec.info) {
      this.errors.push('Falta campo "info"');
    } else {
      if (!spec.info.title) this.errors.push('Falta "info.title"');
      if (!spec.info.version) this.errors.push('Falta "info.version"');
    }

    if (!spec.paths) {
      this.warnings.push('No hay rutas documentadas');
    }

    if (!spec.components) {
      this.warnings.push('No hay componentes documentados');
    } else if (!spec.components.schemas) {
      this.warnings.push('No hay esquemas documentados');
    }
  }

  async validateRouteCoverage(spec) {
    console.log('  📡 Verificando cobertura de rutas Express...');
    
    const expressFiles = await glob('backend/src/**/*.{ts,js}', {
      cwd: path.resolve('.')
    });

    const documentedRoutes = spec.paths ? Object.keys(spec.paths) : [];
    const foundRoutes = [];

    for (const file of expressFiles) {
      const content = fs.readFileSync(file, 'utf8');
      
      // Buscar rutas
      const routePattern = /app\.(get|post|put|delete|patch)\(['"`]([^'"`]+)['"`]/g;
      let match;
      
      while ((match = routePattern.exec(content)) !== null) {
        foundRoutes.push(match[2]);
      }
    }

    // Verificar que todas las rutas encontradas estén documentadas
    const missingRoutes = foundRoutes.filter(route => 
      !documentedRoutes.some(docRoute => docRoute === route || docRoute.includes(route))
    );

    if (missingRoutes.length > 0) {
      this.warnings.push(`Rutas no documentadas: ${missingRoutes.join(', ')}`);
    }

    const coverage = documentedRoutes.length > 0 
      ? ((foundRoutes.length - missingRoutes.length) / foundRoutes.length * 100).toFixed(1)
      : 0;

    console.log(`  ✅ Cobertura de rutas: ${coverage}% (${foundRoutes.length - missingRoutes.length}/${foundRoutes.length})`);
  }

  async validateModelCoverage(spec) {
    console.log('  🗄️  Verificando cobertura de modelos Prisma...');
    
    const schemaPath = path.resolve('backend/prisma/schema.prisma');
    
    if (!fs.existsSync(schemaPath)) {
      this.warnings.push('Schema de Prisma no encontrado');
      return;
    }

    const schemaContent = fs.readFileSync(schemaPath, 'utf8');
    const modelPattern = /model\s+(\w+)\s*\{/g;
    const prismaModels = [];
    let match;

    while ((match = modelPattern.exec(schemaContent)) !== null) {
      prismaModels.push(match[1]);
    }

    const documentedModels = spec.components?.schemas ? Object.keys(spec.components.schemas) : [];
    const missingModels = prismaModels.filter(model => !documentedModels.includes(model));

    if (missingModels.length > 0) {
      this.warnings.push(`Modelos no documentados: ${missingModels.join(', ')}`);
    }

    const coverage = prismaModels.length > 0
      ? ((prismaModels.length - missingModels.length) / prismaModels.length * 100).toFixed(1)
      : 0;

    console.log(`  ✅ Cobertura de modelos: ${coverage}% (${prismaModels.length - missingModels.length}/${prismaModels.length})`);
  }

  validateSchemas(spec) {
    console.log('  📋 Validando esquemas...');
    
    if (!spec.components?.schemas) {
      return;
    }

    Object.entries(spec.components.schemas).forEach(([name, schema]) => {
      if (!schema.type) {
        this.errors.push(`Esquema "${name}" sin tipo`);
      }

      if (schema.type === 'object' && !schema.properties) {
        this.warnings.push(`Esquema "${name}" es objeto pero no tiene propiedades`);
      }
    });

    console.log(`  ✅ ${Object.keys(spec.components.schemas).length} esquemas validados`);
  }

  getResult() {
    const isValid = this.errors.length === 0;
    
    if (!isValid) {
      console.error('\n❌ Errores de validación:');
      this.errors.forEach(error => console.error(`  - ${error}`));
    }

    if (this.warnings.length > 0) {
      console.warn('\n⚠️  Advertencias:');
      this.warnings.forEach(warning => console.warn(`  - ${warning}`));
    }

    if (isValid && this.warnings.length === 0) {
      console.log('\n✅ OpenSpec válido');
    }

    return {
      isValid,
      errors: this.errors,
      warnings: this.warnings
    };
  }
}

async function validate() {
  const validator = new OpenSpecValidator();
  const result = await validator.validate('./specs/openspec/openapi.yaml');

  if (!result.isValid) {
    console.error('\n❌ Validación de OpenSpec falló');
    process.exit(1);
  }

  return result;
}

if (require.main === module) {
  validate().catch(error => {
    console.error('Error en validación:', error);
    process.exit(1);
  });
}

module.exports = { validate, OpenSpecValidator };

