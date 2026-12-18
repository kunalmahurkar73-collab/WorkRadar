# Development Workflow

**Status:** Step 3 engineering standard; implementation not authorized. Baseline: Master PRD v3.0 plus approved v3.0.1 delta (D01–D66). Read `docs/06-delivery/PRD_ACCEPTANCE_RECORD.md`, `docs/01-product/PRODUCT_DECISIONS.md` and `docs/06-delivery/RELEASE_SCOPE_MATRIX.md`. These standards operationalize, not replace, approved requirements. Conflicts require owner resolution. Targets are unmeasured.

## Roles and sequence
Owner approves decisions and stage gates; ChatGPT planning/docs/review; Stitch design; Codex engineering execution. Original workshop preserved: -1 setup, 0 context, 1 PRD, 2 skill, 3 rules, 4 design, 5 build, 5B acceptance, 6 GitHub, 7 Vercel, 7b session switching, 9 data plan, 10 database, 11 friend test, 12 AI workflow. No code in Step 3 or 4.
## Each task
Read AGENTS, STATUS, approved baseline and relevant standards; state current gate and source IDs. Ask essential questions, propose smallest change, identify risks and evidence; wait for authorization. Implement only authorized scope later; test, report changes and unresolved items, stop at gate. Use write-prd for requirement changes; no silent scope expansion.
## Session continuity
End session: update STATUS under 15 lines with gate, completed evidence, next action and blockers; checkpoint only if Git authorized. New session: read AGENTS and STATUS, summarize in five lines, no edits until approval. Rollback: inspect last three versions if available, propose safe recovery, never destructive reset without consent.
## Documentation maintenance
Master PRD v3.0 and PDFs are snapshots; v3.0.1 acceptance delta governs conflicts. README and AGENTS point to delta; do not rewrite approved snapshots without separate approval. Record actual prompts, AI output, human changes and trade-offs for Step 12. Keep original workshop and requirements untouched.
