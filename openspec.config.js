const path = require('path');

module.exports = {
  spec: {
    title: "LTI Talent Tracking System API",
    version: "0.0.0.001",
    description: "SDD Backend Specification - Auto-generated from Express + Prisma",
    openapi: "3.0.3"
  },
  sources: [
    {
      type: "express",
      path: "./backend/src",
      include: ["**/*.ts", "**/*.js"]
    },
    {
      type: "prisma",
      path: "./backend/prisma/schema.prisma"
    }
  ],
  output: {
    format: "yaml",
    path: "./specs/openspec/openapi.yaml"
  },
  plugins: [
    "express-routes",
    "prisma-models",
    "response-schemas"
  ]
};

