import fs from "fs";
import yaml from "js-yaml";

const openapi = yaml.load(
  fs.readFileSync("specs/openspec/openapi.yaml", "utf8"),
);
const uiSpec = JSON.parse(
  fs.readFileSync("specs/speckit/ui-spec.json", "utf8"),
);

const endpointsCount = Object.values(openapi.paths || {}).reduce(
  (acc, item) => acc + Object.keys(item).length,
  0,
);
const componentsCount = Object.keys(uiSpec.components || {}).length;
const modelsCount = Object.keys(
  (openapi.components || {}).schemas || {},
).length;

const okEndpoints = endpointsCount > 0;
const okComponents = componentsCount > 0;
const okModels = modelsCount > 0;

console.log(
  `Endpoints: ${endpointsCount} | Components: ${componentsCount} | Models: ${modelsCount}`,
);

if (!okEndpoints || !okComponents || !okModels) {
  console.error(
    "❌ Validación SDD fallida: faltan endpoints, componentes o modelos.",
  );
  process.exit(2);
}

console.log("✅ Validación SDD OK.");
