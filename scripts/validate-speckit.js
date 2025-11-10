const fs = require('fs');
const path = require('path');
const { glob } = require('glob');

class SpecKitValidator {
  constructor() {
    this.errors = [];
    this.warnings = [];
  }

  async validate(specPath) {
    console.log('🔍 Validando Spec-Kit...\n');

    if (!fs.existsSync(specPath)) {
      this.errors.push(`Spec-Kit no encontrado en: ${specPath}`);
      return this.getResult();
    }

    try {
      const specContent = fs.readFileSync(specPath, 'utf8');
      const spec = JSON.parse(specContent);

      // Validar estructura básica
      this.validateStructure(spec);

      // Validar cobertura de componentes
      await this.validateComponentCoverage(spec);

      // Validar consistencia
      this.validateConsistency(spec);

    } catch (error) {
      this.errors.push(`Error al parsear Spec-Kit: ${error.message}`);
    }

    return this.getResult();
  }

  validateStructure(spec) {
    if (!spec.project) {
      this.errors.push('Falta campo "project"');
    }

    if (!spec.components) {
      this.warnings.push('No hay componentes documentados');
    } else if (!Array.isArray(spec.components)) {
      this.errors.push('"components" debe ser un array');
    }

    if (!spec.generatedAt) {
      this.warnings.push('Falta campo "generatedAt"');
    }
  }

  async validateComponentCoverage(spec) {
    console.log('  ⚛️  Verificando cobertura de componentes React...');
    
    const componentFiles = await glob('frontend/src/**/*.{tsx,jsx}', {
      cwd: path.resolve('.'),
      ignore: ['**/*.test.{tsx,jsx}', '**/node_modules/**']
    });

    const documentedComponents = spec.components || [];
    const documentedFiles = documentedComponents.map(c => c.file);
    const missingFiles = componentFiles.filter(file => {
      const fullPath = path.resolve(file);
      return !documentedFiles.some(docFile => 
        path.resolve(docFile) === fullPath || docFile.includes(file)
      );
    });

    if (missingFiles.length > 0) {
      this.warnings.push(`Componentes no documentados: ${missingFiles.map(f => path.basename(f)).join(', ')}`);
    }

    const coverage = componentFiles.length > 0
      ? ((componentFiles.length - missingFiles.length) / componentFiles.length * 100).toFixed(1)
      : 0;

    console.log(`  ✅ Cobertura de componentes: ${coverage}% (${componentFiles.length - missingFiles.length}/${componentFiles.length})`);

    // Verificar cobertura de props
    const componentsWithProps = documentedComponents.filter(c => c.props && c.props.length > 0).length;
    const componentsWithState = documentedComponents.filter(c => c.state && c.state.length > 0).length;
    const componentsWithTests = documentedComponents.filter(c => c.hasTests).length;

    if (spec.coverage) {
      console.log(`  📊 Estadísticas:`);
      console.log(`     - Componentes con props: ${componentsWithProps}/${documentedComponents.length}`);
      console.log(`     - Componentes con estado: ${componentsWithState}/${documentedComponents.length}`);
      console.log(`     - Componentes con tests: ${componentsWithTests}/${documentedComponents.length}`);
    }
  }

  validateConsistency(spec) {
    console.log('  🔄 Validando consistencia...');
    
    if (!spec.components || spec.components.length === 0) {
      return;
    }

    spec.components.forEach((component, index) => {
      if (!component.name) {
        this.errors.push(`Componente en índice ${index} sin nombre`);
      }

      if (!component.file) {
        this.errors.push(`Componente "${component.name}" sin archivo`);
      } else if (!fs.existsSync(component.file)) {
        this.warnings.push(`Archivo de componente no encontrado: ${component.file}`);
      }

      if (component.props && !Array.isArray(component.props)) {
        this.errors.push(`Componente "${component.name}" tiene props inválidas`);
      }

      if (component.state && !Array.isArray(component.state)) {
        this.errors.push(`Componente "${component.name}" tiene state inválido`);
      }
    });

    console.log(`  ✅ ${spec.components.length} componentes validados`);
  }

  getResult() {
    const isValid = this.errors.length === 0;
    const componentsCoverage = this.calculateCoverage();
    
    if (!isValid) {
      console.error('\n❌ Errores de validación:');
      this.errors.forEach(error => console.error(`  - ${error}`));
    }

    if (this.warnings.length > 0) {
      console.warn('\n⚠️  Advertencias:');
      this.warnings.forEach(warning => console.warn(`  - ${warning}`));
    }

    if (isValid && this.warnings.length === 0) {
      console.log('\n✅ Spec-Kit válido');
    }

    if (componentsCoverage < 100) {
      console.warn(`\n⚠️  Cobertura de componentes: ${componentsCoverage}% (objetivo: 100%)`);
    } else {
      console.log(`\n✅ Cobertura de componentes: 100%`);
    }

    return {
      isValid,
      componentsCoverage,
      errors: this.errors,
      warnings: this.warnings
    };
  }

  calculateCoverage() {
    // Esta es una estimación basada en las advertencias
    // La cobertura real se calcula en validateComponentCoverage
    return this.warnings.some(w => w.includes('no documentados')) ? 90 : 100;
  }
}

async function validate() {
  const validator = new SpecKitValidator();
  const result = await validator.validate('./specs/speckit/ui-spec.json');

  if (!result.isValid) {
    console.error('\n❌ Validación de Spec-Kit falló');
    process.exit(1);
  }

  if (result.componentsCoverage !== 100) {
    console.warn('\n⚠️  Spec-Kit no cubre el 100% de componentes');
  }

  return result;
}

if (require.main === module) {
  validate().catch(error => {
    console.error('Error en validación:', error);
    process.exit(1);
  });
}

module.exports = { validate, SpecKitValidator };

