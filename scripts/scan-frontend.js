import fs from "fs";
import fg from "fast-glob";

export const scanFrontendSpec = async () => {
  const files = await fg(["frontend/src/**/*.{tsx,jsx,ts,js}"], { dot: false });
  const components = {};
  const apiCallRe = /\bfetch\s*\(|\baxios\./g;

  for (const f of files) {
    const src = fs.readFileSync(f, "utf8");
    const name = inferComponentName(f, src);
    if (!name) continue;

    const apiCalls = (src.match(apiCallRe) || []).map(() => ({ file: f }));
    components[name] = {
      file: f,
      props: inferProps(src),
      state: inferState(src),
      apiCalls,
      dependencies: [],
      description: "",
    };
  }

  if (
    Object.keys(components).length === 0 &&
    fs.existsSync("frontend/src/App.tsx")
  ) {
    components.App = {
      file: "frontend/src/App.tsx",
      props: [],
      state: "none",
      apiCalls: [],
      dependencies: ["logo.svg", "App.css"],
      description: "Root component - Currently default CRA template",
    };
  }

  return {
    version: "0.0.0.001",
    components,
    dataFlows: {
      current: Object.values(components).some(
        (c) => (c.apiCalls || []).length > 0,
      )
        ? "Direct API calls from components"
        : "No API communication implemented",
      planned: {
        userManagement:
          "Components → API Client → Express → Prisma → PostgreSQL",
      },
    },
    routing: {
      current: "No routing implemented",
      plannedRoutes: ["/", "/users", "/login", "/dashboard"],
    },
  };
};

const inferComponentName = (file, src) => {
  const m =
    src.match(/export\s+default\s+function\s+(\w+)/) ||
    src.match(/function\s+(\w+)\s*\(/) ||
    src.match(/const\s+(\w+)\s*=\s*\(/);
  if (m) return m[1];
  const b = file.split("/").pop();
  return b?.replace(/\.(tsx|jsx|ts|js)$/, "");
};

const inferProps = (src) => {
  const m = src.match(/Props\s*=\s*{([^}]*)}/) || [];
  return m[1]
    ? m[1]
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
    : [];
};

const inferState = (src) => {
  return /\buseState\(/.test(src) ? "useState" : "none";
};

// Ejecutar si es el módulo principal
if (
  import.meta.url === `file://${process.argv[1]}` ||
  process.argv[1]?.endsWith("scan-frontend.js")
) {
  const res = await scanFrontendSpec();
  console.log(JSON.stringify(res, null, 2));
}
