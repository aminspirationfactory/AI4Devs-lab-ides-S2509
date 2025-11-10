const fs = require('fs');
const path = require('path');
const { glob } = require('glob');
const config = require('../speckit.config.js');

class SpecKitGenerator {
  constructor(config) {
    this.config = config;
    this.spec = {
      project: config.project,
      generatedAt: new Date().toISOString(),
      components: [],
      apiContracts: [],
      dependencies: []
    };
  }

  async analyzeComponents() {
    console.log('⚛️  Analizando componentes React...');
    const componentFiles = await glob(this.config.sources.components, {
      cwd: path.resolve('.')
    });

    for (const file of componentFiles) {
      const filePath = path.resolve(file);
      const content = fs.readFileSync(filePath, 'utf8');
      
      const componentSpec = this.extractComponentSpec(file, content);
      if (componentSpec) {
        this.spec.components.push(componentSpec);
      }
    }

    console.log(`✅ Analizados ${this.spec.components.length} componentes`);
  }

  extractComponentSpec(filePath, content) {
    const fileName = path.basename(filePath, path.extname(filePath));
    
    // Detectar si es un componente funcional o de clase
    const isFunctional = /^(export\s+)?(default\s+)?function\s+(\w+)/.test(content) ||
                         /^(export\s+)?(default\s+)?const\s+(\w+)\s*=\s*(\([^)]*\)\s*=>|\([^)]*\)\s*:\s*\w+\s*=>)/.test(content);
    
    // Extraer nombre del componente
    const functionMatch = content.match(/(?:export\s+)?(?:default\s+)?function\s+(\w+)/);
    const constMatch = content.match(/(?:export\s+)?(?:default\s+)?const\s+(\w+)\s*=/);
    const componentName = functionMatch?.[1] || constMatch?.[1] || fileName;

    // Extraer props (TypeScript interfaces/types)
    const props = this.extractProps(content);
    
    // Extraer estado (useState hooks)
    const state = this.extractState(content);
    
    // Extraer eventos
    const events = this.extractEvents(content);
    
    // Extraer llamadas a API
    const apiCalls = this.extractAPICalls(content);
    
    // Extraer dependencias (imports)
    const dependencies = this.extractDependencies(content);

    return {
      name: componentName,
      file: filePath,
      type: isFunctional ? 'functional' : 'class',
      props: props.length > 0 ? props : undefined,
      state: state.length > 0 ? state : undefined,
      events: events.length > 0 ? events : undefined,
      apiCalls: apiCalls.length > 0 ? apiCalls : undefined,
      dependencies: dependencies.length > 0 ? dependencies : undefined,
      hasTests: this.hasTests(filePath)
    };
  }

  extractProps(content) {
    const props = [];
    
    // Buscar interfaces de props
    const interfacePattern = /interface\s+(\w+Props)\s*\{([^}]+)\}/g;
    let match;
    
    while ((match = interfacePattern.exec(content)) !== null) {
      const interfaceName = match[1];
      const interfaceBody = match[2];
      
      // Extraer propiedades
      const propPattern = /(\w+)(\??):\s*([^;]+);/g;
      let propMatch;
      
      while ((propMatch = propPattern.exec(interfaceBody)) !== null) {
        props.push({
          name: propMatch[1],
          type: propMatch[3].trim(),
          required: propMatch[2] !== '?'
        });
      }
    }

    // Buscar tipos de props
    const typePattern = /type\s+(\w+Props)\s*=\s*\{([^}]+)\}/g;
    while ((match = typePattern.exec(content)) !== null) {
      const typeBody = match[2];
      const propPattern = /(\w+)(\??):\s*([^;]+);/g;
      let propMatch;
      
      while ((propMatch = propPattern.exec(typeBody)) !== null) {
        props.push({
          name: propMatch[1],
          type: propMatch[3].trim(),
          required: propMatch[2] !== '?'
        });
      }
    }

    return props;
  }

  extractState(content) {
    const state = [];
    
    // Buscar useState hooks
    const useStatePattern = /const\s+\[([^,]+),\s*([^\]]+)\]\s*=\s*useState(?:<([^>]+)>)?\(([^)]*)\)/g;
    let match;
    
    while ((match = useStatePattern.exec(content)) !== null) {
      state.push({
        name: match[1].trim(),
        setter: match[2].trim(),
        type: match[3] || 'any',
        initialValue: match[4].trim() || 'undefined'
      });
    }

    return state;
  }

  extractEvents(content) {
    const events = [];
    
    // Buscar event handlers
    const handlerPattern = /(?:const|function)\s+(\w+Handler|\w+Click|\w+Change|\w+Submit)\s*=\s*(?:\([^)]*\)\s*=>|\([^)]*\)\s*:\s*\w+\s*=>|\([^)]*\)\s*\{)/g;
    let match;
    
    while ((match = handlerPattern.exec(content)) !== null) {
      events.push({
        name: match[1],
        type: this.inferEventType(match[1])
      });
    }

    // Buscar onClick, onChange, etc. inline
    const inlineHandlerPattern = /(on\w+)=\{([^}]+)\}/g;
    while ((match = inlineHandlerPattern.exec(content)) !== null) {
      events.push({
        name: match[1],
        type: match[1].toLowerCase(),
        handler: match[2].trim()
      });
    }

    return events;
  }

  inferEventType(handlerName) {
    if (handlerName.includes('Click')) return 'click';
    if (handlerName.includes('Change')) return 'change';
    if (handlerName.includes('Submit')) return 'submit';
    if (handlerName.includes('Focus')) return 'focus';
    if (handlerName.includes('Blur')) return 'blur';
    return 'custom';
  }

  extractAPICalls(content) {
    const apiCalls = [];
    
    // Buscar fetch, axios, etc.
    const fetchPattern = /(?:fetch|axios\.(get|post|put|delete|patch))\(['"`]([^'"`]+)['"`]/g;
    let match;
    
    while ((match = fetchPattern.exec(content)) !== null) {
      const method = match[1] || 'GET';
      const url = match[2];
      
      apiCalls.push({
        method: method.toUpperCase(),
        url: url,
        type: 'fetch'
      });
    }

    return apiCalls;
  }

  extractDependencies(content) {
    const dependencies = [];
    
    // Buscar imports
    const importPattern = /import\s+(?:(?:\{[^}]+\}|\*\s+as\s+\w+|\w+)\s+from\s+)?['"]([^'"]+)['"]/g;
    let match;
    
    while ((match = importPattern.exec(content)) !== null) {
      dependencies.push({
        source: match[1],
        type: this.inferDependencyType(match[1])
      });
    }

    return dependencies;
  }

  inferDependencyType(source) {
    if (source.startsWith('react')) return 'framework';
    if (source.startsWith('@')) return 'scoped-package';
    if (source.startsWith('.')) return 'local';
    return 'external';
  }

  hasTests(filePath) {
    const testFile = filePath.replace(/\.(tsx|jsx)$/, '.test.$1');
    return fs.existsSync(testFile);
  }

  async extractComponentSpecs() {
    // Ya se extrajeron en analyzeComponents
    return this.spec.components;
  }

  async generateAPIContracts() {
    console.log('📋 Generando contratos de API...');
    
    // Extraer contratos de los componentes
    this.spec.components.forEach(component => {
      if (component.apiCalls && component.apiCalls.length > 0) {
        component.apiCalls.forEach(apiCall => {
          this.spec.apiContracts.push({
            component: component.name,
            method: apiCall.method,
            endpoint: apiCall.url,
            description: `API call from ${component.name}`
          });
        });
      }
    });

    console.log(`✅ Generados ${this.spec.apiContracts.length} contratos de API`);
  }

  async generateSpecification() {
    // Asegurar que el directorio de salida existe
    const outputDir = path.dirname(this.config.output.path);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Calcular cobertura
    this.spec.coverage = {
      components: this.spec.components.length,
      componentsWithProps: this.spec.components.filter(c => c.props).length,
      componentsWithState: this.spec.components.filter(c => c.state).length,
      componentsWithTests: this.spec.components.filter(c => c.hasTests).length,
      apiContracts: this.spec.apiContracts.length
    };

    fs.writeFileSync(
      this.config.output.path,
      JSON.stringify(this.spec, null, 2),
      'utf8'
    );
    
    console.log(`✅ Spec-Kit generado en: ${this.config.output.path}`);
  }
}

async function generateSpecKit() {
  const analyzer = new SpecKitGenerator(config);
  
  await analyzer.analyzeComponents();
  await analyzer.extractComponentSpecs();
  await analyzer.generateAPIContracts();
  await analyzer.generateSpecification();
}

if (require.main === module) {
  generateSpecKit().catch(console.error);
}

module.exports = { generateSpecKit, SpecKitGenerator };

