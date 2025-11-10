const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const { glob } = require('glob');
const config = require('../openspec.config.js');

class OpenSpecGenerator {
  constructor(config) {
    this.config = config;
    this.spec = {
      openapi: config.spec.openapi || '3.0.3',
      info: {
        title: config.spec.title,
        version: config.spec.version,
        description: config.spec.description
      },
      servers: [
        {
          url: 'http://localhost:3010',
          description: 'Development server'
        }
      ],
      paths: {},
      components: {
        schemas: {}
      }
    };
  }

  async extractFromExpress() {
    console.log('📡 Extrayendo rutas de Express...');
    const expressFiles = await glob(this.config.sources[0].include, {
      cwd: path.resolve(this.config.sources[0].path)
    });

    for (const file of expressFiles) {
      const filePath = path.join(this.config.sources[0].path, file);
      const content = fs.readFileSync(filePath, 'utf8');
      
      // Extraer rutas usando regex
      const routePatterns = [
        /app\.(get|post|put|delete|patch)\(['"`]([^'"`]+)['"`]/g,
        /router\.(get|post|put|delete|patch)\(['"`]([^'"`]+)['"`]/g
      ];

      routePatterns.forEach(pattern => {
        let match;
        while ((match = pattern.exec(content)) !== null) {
          const method = match[1].toLowerCase();
          const route = match[2];
          
          if (!this.spec.paths[route]) {
            this.spec.paths[route] = {};
          }

          // Determinar tipo de respuesta basado en el método
          let responseSchema = {
              type: 'string',
              example: 'Hola LTI!'
          };

          this.spec.paths[route][method] = {
            summary: `Endpoint ${method.toUpperCase()} ${route}`,
            description: `Auto-generated from ${file}`,
            responses: {
              '200': {
                description: 'Successful response',
                content: {
                  'text/plain': {
                    schema: {
                      type: 'string',
                      example: 'Hola LTI!'
                    }
                  }
                }
              },
              '500': {
                description: 'Server error'
              }
            }
          };
        }
      });
    }

    console.log(`✅ Encontradas ${Object.keys(this.spec.paths).length} rutas`);
  }

  async extractFromPrisma() {
    console.log('🗄️  Extrayendo modelos de Prisma...');
    const schemaPath = path.resolve(this.config.sources[1].path);
    
    if (!fs.existsSync(schemaPath)) {
      console.warn('⚠️  Schema de Prisma no encontrado');
      return;
    }

    const schemaContent = fs.readFileSync(schemaPath, 'utf8');
    
    // Extraer modelos
    const modelPattern = /model\s+(\w+)\s*\{([^}]+)\}/gs;
    let modelMatch;

    while ((modelMatch = modelPattern.exec(schemaContent)) !== null) {
      const modelName = modelMatch[1];
      const modelBody = modelMatch[2];
      
      const schema = {
        type: 'object',
        properties: {},
        required: []
      };

      // Extraer campos
      const fieldPattern = /(\w+)\s+(\w+)(\??)\s*(@[^\n]*)?/g;
      let fieldMatch;

      while ((fieldMatch = fieldPattern.exec(modelBody)) !== null) {
        const fieldName = fieldMatch[1];
        const fieldType = fieldMatch[2];
        const isOptional = fieldMatch[3] === '?';
        const attributes = fieldMatch[4] || '';

        // Mapear tipos de Prisma a tipos OpenAPI
        const typeMap = {
          'String': 'string',
          'Int': 'integer',
          'Float': 'number',
          'Boolean': 'boolean',
          'DateTime': 'string',
          'Json': 'object'
        };

        const openApiType = typeMap[fieldType] || 'string';
        
        schema.properties[fieldName] = {
          type: openApiType,
          ...(openApiType === 'string' && fieldType === 'DateTime' ? { format: 'date-time' } : {})
        };

        if (!isOptional && !attributes.includes('@default')) {
          schema.required.push(fieldName);
        }

        // Manejar @id
        if (attributes.includes('@id')) {
          schema.properties[fieldName].description = 'Primary key';
        }
      }

      this.spec.components.schemas[modelName] = schema;
    }

    console.log(`✅ Encontrados ${Object.keys(this.spec.components.schemas).length} modelos`);
  }

  async processRoutes() {
    console.log('🔄 Procesando rutas...');
    // Las rutas ya fueron procesadas en extractFromExpress
  }

  async generate() {
    // Asegurar que el directorio de salida existe
    const outputDir = path.dirname(this.config.output.path);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Generar YAML
    const yamlContent = yaml.dump(this.spec, {
      indent: 2,
      lineWidth: -1
    });

    fs.writeFileSync(this.config.output.path, yamlContent, 'utf8');
    console.log(`✅ OpenSpec generado en: ${this.config.output.path}`);
  }
}

async function generateOpenSpec() {
  const generator = new OpenSpecGenerator(config);
  
  await generator.extractFromExpress();
  await generator.extractFromPrisma();
  await generator.processRoutes();
  await generator.generate();
}

if (require.main === module) {
  generateOpenSpec().catch(console.error);
}

module.exports = { generateOpenSpec, OpenSpecGenerator };

