# Coding Standards

**Status:** Step 3 engineering standard; implementation not authorized. Baseline: Master PRD v3.0 plus approved v3.0.1 delta (D01–D66). Read `docs/06-delivery/PRD_ACCEPTANCE_RECORD.md`, `docs/01-product/PRODUCT_DECISIONS.md` and `docs/06-delivery/RELEASE_SCOPE_MATRIX.md`. These standards operationalize, not replace, approved requirements. Conflicts require owner resolution. Targets are unmeasured.

## Stack and conventions
Approved Next.js, TypeScript, Tailwind, shadcn/ui. Select exact supported versions at Step 5 after compatibility/security review; use npm lockfile and npm.cmd on Windows. No PowerShell policy changes. TypeScript strict; avoid any and unchecked casts; validate external input at boundaries. Use descriptive names, small cohesive modules, explicit return types at public boundaries, shared domain types rather than duplicate contracts. Prefer composition and accessible primitives. No secrets, real records or machine-specific absolute paths in code.
## Proposed layout (not created)
`src/app` routes and composition; `src/domain` pure entities/rules; `src/application` use cases and ports; `src/adapters` fixtures, providers and future persistence; `src/components` UI; `src/lib` cross-cutting utilities; `tests` unit/integration/e2e; `evals` existing fixtures. Confirm layout at Step 5; do not scaffold now.
## Quality checks
Plan scripts for lint, typecheck, unit, integration, e2e and production build. Pin dependencies, review licenses and advisories, justify additions, avoid broad upgrades. Use stable IDs, UTC timestamps with explicit display timezone, integer or validated numeric quantities, explicit unknown values. Errors use stable codes and safe messages; never swallow failures. Review duplication, complexity and dependency direction. No unrelated refactors.
