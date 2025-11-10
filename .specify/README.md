# .specify Directory

This directory contains the configuration and templates for **Spec-Kit** (Specification-Driven Development).

## Structure

```
.specify/
├── config.yaml          # Main configuration file
├── templates/           # Markdown templates for documentation
│   ├── backend.md       # Backend API template
│   └── frontend.md      # Frontend component template
├── scripts/             # Generation scripts
│   └── generate.sh     # Main generation script
└── README.md           # This file
```

## Configuration

The `config.yaml` file defines:

- **Project metadata**: Name, version, description
- **Specification sources**: Backend (OpenSpec) and Frontend (Spec-Kit)
- **Generation settings**: Auto-generation, watch mode, triggers
- **Validation rules**: Coverage thresholds, strict mode
- **Output paths**: Where generated specs are saved

## Usage

### Manual Generation

```bash
# Using npm scripts (recommended)
npm run sdd:generate

# Using the shell script
bash .specify/scripts/generate.sh
```

### Auto-Generation

The system automatically regenerates specifications when:

- Files in `backend/src/**/*` change → Regenerates OpenSpec
- Files in `frontend/src/**/*` change → Regenerates Spec-Kit
- `backend/prisma/schema.prisma` changes → Regenerates both

### Watch Mode

```bash
npm run sdd:watch
```

This will watch for changes and automatically regenerate the SDD.

## Templates

Templates in `.specify/templates/` are used to format the generated documentation. They use a simple template syntax for dynamic content insertion.

## Integration with Cursor

Cursor is configured to automatically trigger generation via `.cursor/rules/sdd-generation.mdc` when files change.

---

*This directory follows the Spec-Kit standard structure for Specification-Driven Development.*

