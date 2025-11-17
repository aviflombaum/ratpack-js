# Repository Guidelines

## Project Structure & Module Organization
- CLI entrypoint: `bin/cli.js` (Bun shebang) parses flags, delegates to `src/index.js`.
- Core flow: `src/index.js` validates names, runs prompts, copies templates, installs deps, and optionally initializes git.
- Utilities: `src/utils/` houses `files.js` (template copy/render), `logger.js` (chalk-based output), and `validator.js` (name checks/title-casing).
- Templates: `templates/base/` contains the generated Vite + Handlebars site (`vite.config.js.ejs`, `src/index.html.ejs`, CSS, scripts). Update both the template and any mirrored behavior in `src/` when changing scaffolding.
- Docs: Root `README.md` explains runtime usage; `templates/base/README.md.ejs` is shipped to generated projects.

## Build, Test, and Development Commands
- `bun ./bin/cli.js demo-site` — run the generator locally from repo root; add `--yes` to skip prompts.
- `bun test` — execute Bun’s built-in test runner (wired to `npm test` and `prepublishOnly`).
- Use Bun ≥1.0 and Node ≥20 (per `package.json` engines). npm consumers run via `npx create-ratpack <name>`.

## Coding Style & Naming Conventions
- ES modules everywhere; 2-space indentation; favor single quotes and template literals for user-facing strings.
- Keep functions small and linear; prefer early returns for validation and error handling.
- When logging, use `logger` helpers (`brand`, `cmd`, `dim`, `step`, `error`) to maintain consistent coloring and phrasing.
- Template files use EJS placeholders (`<%= %>`). Keep file names and includes aligned with Vite conventions.

## Testing Guidelines
- Add Bun tests alongside source as `*.test.js` under `src/` (e.g., `src/utils/logger.test.js`) to keep implementation and coverage close.
- Focus on: prompt flows (with skipPrompts), validator behavior, template rendering helpers, and command error handling.
- Aim for meaningful coverage on file-system mutations; prefer using temporary directories/fixtures under `templates/base/` when asserting generated output.
- Run `bun test` before publishing or opening a PR.

## Commit & Pull Request Guidelines
- Commit messages: short, imperative, and scoped; conventional style is preferred (e.g., `feat: add git init flag`, `fix: rollback on install failure`).
- PRs should include: purpose/behavior summary, testing notes (`bun test`), and, when touching templates, a brief “generated output” note (paths or diffs) to show impact.
- Link related issues and keep changesets focused; avoid combining template rewrites with unrelated refactors.

## Template & Security Notes
- When editing `templates/base/`, mirror any new runtime requirements in `package.json.ejs` and `README.md.ejs` to keep generated projects coherent.
- Avoid embedding secrets or tokens in templates or sample configs; generated projects should be safe for public repos by default.
