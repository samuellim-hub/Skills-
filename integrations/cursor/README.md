# Cursor Integration

![cursor](https://img.shields.io/badge/Integration-cursor-0A66C2)

This directory contains converted Claude Skills for **Cursor**.

## Included Skills

- **360** skills generated from this repository.

## Format

Flat Cursor rules: `rules/<skill-name>.mdc` with Cursor-compatible frontmatter (`description`, `globs`, `alwaysApply`).

## Install

### Manual

Copy `integrations/cursor/rules/*.mdc` into your project `.cursor/rules/` directory.

### Script

```bash
git clone https://github.com/alirezarezvani/claude-skills.git
cd claude-skills
./scripts/install.sh --tool cursor
```

## Verify

Open Cursor rules panel or run `find .cursor/rules -name "*.mdc" | wc -l` in your project.

## Update

Re-run `./scripts/convert.sh --tool cursor` and then reinstall with `./scripts/install.sh --tool cursor --target <project-dir>`.

## Source Repository

- https://github.com/alirezarezvani/claude-skills
