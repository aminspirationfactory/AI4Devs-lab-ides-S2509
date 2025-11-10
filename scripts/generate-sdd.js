import fs from "fs";
import path from "path";
import { parseExpressEndpoints } from "./parse-express.js";
import { parsePrismaModels } from "./parse-prisma.js";
import { scanFrontendSpec } from "./scan-frontend.js";
import {
  loadOpenAPI,
  saveOpenAPI,
  compileTemplate,
  registerPartials,
  writeFileSafe,
} from "./utils.js";
import chalk from "chalk";

const OPENAPI_PATH = "specs/openspec/openapi.yaml";
const SPECKIT_PATH = "specs/speckit/ui-spec.json";

const updateOpenAPIWithEndpoints = (openapi, endpoints, models) => {
  openapi.openapi = "3.0.3";
  openapi.info = openapi.info || {
    title: "LTI Talent Tracking System API",
    version: "0.0.0.001",
    description:
      "SDD Backend Specification - Auto-generated from Express + Prisma",
  };
  openapi.paths = openapi.paths || {};
  openapi.components = openapi.components || { schemas: {} };
  openapi.tags = openapi.tags || [
    { name: "health", description: "System health monitoring" },
  ];

  // endpoints → paths
  endpoints.forEach((ep) => {
    const pathItem = openapi.paths[ep.path] || {};
    const method = ep.method.toLowerCase();
    pathItem[method] = pathItem[method] || {
      summary: `Auto: ${ep.method} ${ep.path}`,
      tags: ep.tags || ["general"],
      responses: { 200: { description: "OK" } },
    };
    openapi.paths[ep.path] = pathItem;
  });

  // prisma models → components.schemas
  models.forEach((m) => {
    const properties = {};
    const required = [];

    m.fields.forEach((f) => {
      properties[f.name] = f.schema;
      if (f.required) required.push(f.name);
    });

    openapi.components.schemas[m.name] = {
      type: "object",
      properties,
      ...(required.length ? { required } : {}),
    };
  });

  return openapi;
};

const main = async () => {
  console.log(chalk.cyan("↻ Generando SDD..."));

  const endpoints = await parseExpressEndpoints();
  const { models } = parsePrismaModels();
  const uiSpec = await scanFrontendSpec();

  // Guardar SpecKit
  writeFileSafe(SPECKIT_PATH, JSON.stringify(uiSpec, null, 2));

  // Actualizar OpenAPI
  const openapi = updateOpenAPIWithEndpoints(
    loadOpenAPI(OPENAPI_PATH) || {},
    endpoints,
    models,
  );
  saveOpenAPI(OPENAPI_PATH, openapi);

  // Render SDD con Handlebars
  registerPartials("specs/templates");
  const data = {
    endpoints,
    openapi,
    ...uiSpec,
    models,
  };

  const templatePath = "docs/sdd/System-Design-Document.md";
  if (fs.existsSync(templatePath)) {
    const final = compileTemplate(templatePath, data);
    writeFileSafe("docs/sdd/System-Design-Document.out.md", final);
  }

  console.log(
    chalk.green("✓ SDD regenerado: docs/sdd/System-Design-Document.out.md"),
  );
  console.log(chalk.gray(`✓ OpenAPI: ${OPENAPI_PATH}`));
  console.log(chalk.gray(`✓ SpecKit: ${SPECKIT_PATH}`));
};

// Ejecutar si es el módulo principal
if (
  import.meta.url === `file://${process.argv[1]}` ||
  process.argv[1]?.endsWith("generate-sdd.js")
) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
