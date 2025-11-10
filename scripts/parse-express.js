import fs from "fs";
import fg from "fast-glob";

const HTTP = [
  "get",
  "post",
  "put",
  "patch",
  "delete",
  "options",
  "head",
  "all",
];

export const parseExpressEndpoints = async () => {
  const files = await fg(["backend/src/**/*.{ts,js}", "src/**/*.{ts,js}"], {
    dot: false,
  });
  const endpoints = [];
  const routeRe = new RegExp(
    `\\b(app|router)\\.(?:${HTTP.join("|")})\\s*\\(\\s*['"\`]([^'"\`]+)['"\`]`,
    "gi",
  );

  files.forEach((f) => {
    const src = fs.readFileSync(f, "utf8");
    let m;
    while ((m = routeRe.exec(src))) {
      const method = (m[0].split(".")[1] || "").split("(")[0].toUpperCase();
      const path = m[2] || m[1]; // fallback
      endpoints.push({ method, path, tags: inferTags(path) });
    }
  });

  // Health default
  if (!endpoints.find((e) => e.path === "/" && e.method === "GET")) {
    endpoints.push({ method: "GET", path: "/", tags: ["health"] });
  }

  return uniqueBy(endpoints, (e) => `${e.method} ${e.path}`);
};

const inferTags = (p) => {
  if (p === "/" || p.includes("health")) return ["health"];
  const seg = p.split("/").filter(Boolean)[0] || "general";
  return [seg];
};

const uniqueBy = (arr, keyFn) => {
  const seen = new Set();
  return arr.filter((x) => {
    const k = keyFn(x);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
};

// Ejecutar si es el módulo principal
if (
  import.meta.url === `file://${process.argv[1]}` ||
  process.argv[1]?.endsWith("parse-express.js")
) {
  parseExpressEndpoints().then((list) =>
    console.log(JSON.stringify(list, null, 2)),
  );
}
