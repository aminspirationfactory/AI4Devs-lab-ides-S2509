import fs from "fs";
import path from "path";
import fg from "fast-glob";
import yaml from "js-yaml";
import Handlebars from "handlebars";
import { fileURLToPath } from "url";

export const readIfExists = (p) =>
  fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null;

export const writeFileSafe = (p, content) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content, "utf8");
};

export const loadOpenAPI = (file) => {
  const content = readIfExists(file);
  if (!content) {
    return {
      openapi: "3.0.3",
      info: {
        title: "LTI Talent Tracking System API",
        version: "0.0.0.001",
        description:
          "SDD Backend Specification - Auto-generated from Express + Prisma",
      },
      paths: {},
      components: { schemas: {} },
      tags: [],
    };
  }
  return yaml.load(content);
};

export const saveOpenAPI = (file, obj) => {
  writeFileSafe(
    file,
    yaml.dump(obj, {
      lineWidth: 120,
      noRefs: true, // Evitar referencias YAML que causan problemas
    }),
  );
};

export const compileTemplate = (tplPath, data) => {
  const src = fs.readFileSync(tplPath, "utf8");
  const tpl = Handlebars.compile(src, { noEscape: true });
  return tpl(data);
};

export const registerPartials = (partialsDir) => {
  if (!fs.existsSync(partialsDir)) return;
  const files = fg.sync(["**/*.hbs"], { cwd: partialsDir, dot: false });
  files.forEach((f) => {
    const full = path.join(partialsDir, f);
    // Manejar tanto .hbs como .md.hbs
    let name = path.basename(f, ".hbs");
    if (name.endsWith(".md")) {
      name = name.replace(".md", "");
    }
    const src = fs.readFileSync(full, "utf8");
    Handlebars.registerPartial(name, src);
  });
};

// crude helpers
Handlebars.registerHelper("json", (ctx) => JSON.stringify(ctx, null, 2));
