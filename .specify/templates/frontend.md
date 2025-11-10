# Frontend Component Specification

## Overview

This section contains the automatically generated specification for React components.

## Components

{{#each components}}
### {{name}}

**File:** `{{file}}`

**Type:** {{type}}

{{#if props}}
**Props:**
{{#each props}}
- `{{name}}` ({{type}}){{#if required}} *required*{{/if}}
{{/each}}
{{/if}}

{{#if state}}
**State:**
{{#each state}}
- `{{name}}` ({{type}}) - Initial: {{initialValue}}
{{/each}}
{{/if}}

{{#if events}}
**Events:**
{{#each events}}
- `{{name}}` ({{type}})
{{/each}}
{{/if}}

{{#if apiCalls}}
**API Calls:**
{{#each apiCalls}}
- {{method}} `{{url}}`
{{/each}}
{{/if}}

**Tests:** {{#if hasTests}}✅ Available{{else}}❌ Not available{{/if}}

---

{{/each}}

## API Contracts

{{#each apiContracts}}
### {{component}} → {{method}} {{endpoint}}

**Description:** {{description}}

---

{{/each}}

