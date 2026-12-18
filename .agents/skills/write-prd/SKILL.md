---
name: write-prd
description: Draft or revise a concise, evidence-grounded product requirements document for WorkRadar features or releases; use when asked to define product requirements, scope, acceptance criteria or a PRD. Planning only, not implementation.
---
# Write a PRD

## Inputs and authority
Read AGENTS.md, Requirements/Assignment.txt, Requirements/Steps to Complete Assignment.txt, docs/MASTER_PRD.md, docs/01-product/PRODUCT_DECISIONS.md, docs/06-delivery/PRD_ACCEPTANCE_RECORD.md, RELEASE_SCOPE_MATRIX.md in the same delivery folder, and docs/05-quality/CONFIDENTIALITY_REQUIREMENTS.md. Read relevant FR/NFR/AIR, workflow and security specifications. If unavailable, report the missing source; do not invent its content. Original assignment governs submission; approved decisions govern product scope. Ask the owner about unresolved conflicts.

## Procedure
1. Identify the user, problem, requested release and evidence. Ask at most three essential product questions; label remaining assumptions and open decisions.
2. Draft the nine sections below in plain English. Separate requirements from proposed implementation choices. Keep R1 narrow; retain R2–R4 as roadmap only unless explicitly approved.
3. Give each new requirement a stable ID (proposed until approved), release, rationale and measurable acceptance criteria including negative, boundary and permission cases. Reuse existing IDs for revisions; never silently renumber.
4. For AI features, specify authorized evidence, deterministic rules, model role, structured output, fallback, evaluation cases, cost/latency and security gates. No autonomous mutations. Do not claim evaluation success without evidence.
5. Apply D66: fictional identities, synthetic records, no confidential employer data or secrets. Flag publication risks.
6. Map requirements to decisions, assignment needs and planned tests; identify dependencies, conflicts and unresolved questions. Report scope changes explicitly.
7. Produce a draft for approval. Do not overwrite approved documents, edit application code, run migrations, commit, push or deploy. Wait for approval before integrating revisions.

## Required PRD sections
1. Problem Statement
2. Target Users
3. User Personas
4. User Journey
5. Key Pain Points
6. Success Metrics (baseline, target, measurement method)
7. MVP Scope (in/out and release boundaries)
8. Assumptions (risks, dependencies, open decisions)
9. Features (must-have vs nice-to-have; IDs and acceptance criteria)

## Output contract
For assignment PRD, keep the final rendered document to two pages; verify page count at export. For enterprise master or feature specifications, use appropriate detail and separate supporting documents. Provide a concise change summary, traceability table and approval request. Mark all untested targets as planned.

## Self-check
All nine sections present; scope explicit; no conflicting approved decisions; measurable criteria; AI and privacy gates applicable; no real identities; sources and unknowns clear. If any check fails, revise or flag the blocker before requesting approval.
