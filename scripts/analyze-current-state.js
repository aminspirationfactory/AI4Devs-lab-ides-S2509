import fs from "fs";
import fg from "fast-glob";
import path from "path";

const detectFrontendComponents = async () => {
  const files = await fg(["frontend/src/**/*.{tsx,jsx,ts,js}"], { dot: false });
  const components = {};

  files.forEach((f) => {
    const name = path.basename(f).replace(/\.(tsx|jsx|ts|js)$/, "");
    if (!components[name]) {
      components[name] = {
        file: f,
        props: [],
        state: "unknown",
        apiCalls: [],
        dependencies: [],
        description: "",
      };
    }
  });

  // Mantener mínimo: asegurar App
  if (!components.App && fs.existsSync("frontend/src/App.tsx")) {
    components.App = {
      file: "frontend/src/App.tsx",
      props: [],
      state: "none",
      apiCalls: [],
      dependencies: ["logo.svg", "App.css"],
      description: "Root component - Currently default CRA template",
    };
  }

  return components;
};

const main = async () => {
  const currentState = {
    backend: {
      endpoints: ["GET /"],
      models: ["User"],
      middlewares: ["basic error handler"],
    },
    frontend: {
      components: await detectFrontendComponents(),
      stateManagement: "none",
      routing: "none",
    },
  };

  fs.mkdirSync("scripts/.cache", { recursive: true });
  fs.writeFileSync(
    "scripts/.cache/current-state.json",
    JSON.stringify(currentState, null, 2),
  );
  console.log("Current state analyzed → scripts/.cache/current-state.json");
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
