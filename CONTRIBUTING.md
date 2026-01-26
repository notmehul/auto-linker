# Contributing to AutoLink

First off, thank you for considering contributing to AutoLink! It's people like you who make the Obsidian ecosystem great.

## 🛠 Development Workflow

### 1. Environment Setup
- Ensure you are on **macOS** (required for native vector search components).
- Install [Bun](https://bun.sh/).
- Clone the repo: `git clone https://github.com/fivelabs/autolink.git`.

### 2. Branching Strategy
- Create a feature branch from `main`: `git checkout -b feat/your-feature-name`.
- Use prefixes: 
  - `feat/` for new features
  - `fix/` for bug fixes
  - `docs/` for documentation updates
  - `refactor/` for code improvements

### 3. Local Testing in your Vault
To see your changes live in Obsidian:
1. Run `bun run dev` in the project root.
2. Create a symbolic link from your vault's plugin folder to this repository:
   ```bash
   # Example command
   ln -s /path/to/autolink /path/to/your-vault/.obsidian/plugins/autolink
   ```
3. Reload Obsidian (Cmd+R) or use the "Hot Reload" plugin to see changes.

### 4. Pull Request Process
- Ensure your code builds successfully: `bun run build`.
- Check for any linting or type errors.
- Update documentation if you're adding new features.
- Open a PR against the `main` branch with a clear description of "Why" and "How".

## 🎨 Code Style

We follow a strict **Clean Architecture** and **Domain-Driven Design (DDD)** approach:
- **Early Returns**: Always use early returns to avoid nested `if` statements.
- **Domain Logic**: Keep business logic (linking logic, classification) separate from Obsidian UI code.
- **Naming**: Use descriptive, domain-specific names (e.g., `LinkSuggester` instead of `Utils`).
- **Small Functions**: Keep functions under 50 lines and files under 200 lines where possible.
- **Library-First**: Check for existing libraries before writing custom helpers.

## 🔒 Security

Security is our top priority. If you discover a security vulnerability, please do **not** open a public issue. 

**To report a security issue:**
1. Email `security@fivelabs.io` with the details.
2. We will acknowledge your report within 48 hours.
3. We will work with you to resolve the issue before making it public.

## ⚖️ Attribution

By contributing, you agree that your contributions will be licensed under the project's MIT License.

Copyright © 2026 **Five Labs**.
