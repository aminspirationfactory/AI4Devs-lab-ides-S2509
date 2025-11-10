import fs from "fs";

const TYPE_MAP = {
  Int: { type: "integer", format: "int32" },
  BigInt: { type: "integer", format: "int64" },
  Float: { type: "number", format: "float" },
  Decimal: { type: "string" },
  String: { type: "string" },
  Boolean: { type: "boolean" },
  DateTime: { type: "string", format: "date-time" },
  Json: { type: "object" },
  Bytes: { type: "string", format: "byte" },
};

export const parsePrismaModels = (
  schemaPathCandidates = [
    "prisma/schema.prisma",
    "backend/prisma/schema.prisma",
  ],
) => {
  const p = schemaPathCandidates.find((fp) => fs.existsSync(fp));
  if (!p) return { models: [] };

  const src = fs.readFileSync(p, "utf8");
  const modelBlocks = [...src.matchAll(/model\s+(\w+)\s+{([\s\S]*?)}/g)];

  const models = modelBlocks.map(([, name, body]) => {
    const fields = body
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith("//") && !l.startsWith("@@"));
    const parsedFields = fields
      .map((line) => {
        const m = line.match(/^(\w+)\s+([\w\[\]]+)(.*)$/);
        if (!m) return null;

        const [, fname, ftypeRaw, rest] = m;
        const isList = /\[\]$/.test(ftypeRaw);
        const ftype = ftypeRaw.replace("[]", "");
        const isOptional = rest?.includes("?") || /\?$/.test(ftypeRaw);
        const hasId = rest?.includes("@id");
        // Los campos con @id siempre son requeridos, incluso si tienen @default
        const required = hasId || (!isOptional && !rest?.includes("@default"));

        const base = TYPE_MAP[ftype] || {
          $ref: `#/components/schemas/${ftype}`,
        };
        const schema = isList ? { type: "array", items: base } : base;

        return {
          name: fname,
          type: isList ? `${ftype}[]` : ftype,
          required,
          schema,
          description: "",
        };
      })
      .filter(Boolean);

    return { name, fields: parsedFields };
  });

  return { models };
};

// Ejecutar si es el módulo principal
if (
  import.meta.url === `file://${process.argv[1]}` ||
  process.argv[1]?.endsWith("parse-prisma.js")
) {
  console.log(JSON.stringify(parsePrismaModels(), null, 2));
}
