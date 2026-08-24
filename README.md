# Skills-

Cursor-ready agent skills converted from the MIT-licensed
[alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills)
library.

## Install for Cursor

```bash
./scripts/install.sh --tool cursor
```

Optional flags:

```bash
./scripts/install.sh --tool cursor --target /path/to/project
./scripts/install.sh --tool cursor --force
```

This copies converted `.mdc` rules into `<target>/.cursor/rules/` (default
target: current directory). Each rule uses `alwaysApply: false` so Cursor
loads it when the task matches the rule description.

## Convert from source skills

If you restore the original `SKILL.md` tree from upstream, regenerate Cursor
rules with:

```bash
./scripts/convert.sh --tool cursor
./scripts/install.sh --tool cursor --force
```

## Attribution

Upstream project: [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills)  
License: MIT (see `LICENSE.claude-skills`)
