# Backend API Specification

## Overview

This section contains the automatically generated OpenAPI specification for the backend API.

## Endpoints

{{#each endpoints}}
### {{method}} {{path}}

**Summary:** {{summary}}

**Description:** {{description}}

**Responses:**
{{#each responses}}
- **{{status}}**: {{description}}
{{/each}}

---

{{/each}}

## Data Models

{{#each models}}
### {{name}}

**Type:** {{type}}

**Properties:**
{{#each properties}}
- `{{name}}` ({{type}}){{#if required}} *required*{{/if}} - {{description}}
{{/each}}

---

{{/each}}

