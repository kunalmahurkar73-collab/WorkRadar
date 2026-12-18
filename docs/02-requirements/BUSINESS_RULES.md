# Business rules and workflows
BR01: Architect offers opportunity; consultant may accept discovery. Gather requirements and questions, prepare SOW (architect or consultant), submit for director due diligence and PO coordination. Delivery assignment requires recorded commercial authorization; discovery may precede PO. No PO creation by WorkRadar.
BR02: Director may directly assign internal API work. Regional work requires appropriate director visibility; notification is not assumed to be approval. Contributor manages competing priorities; customer commitments take precedence when they conflict, with critical incident overrides and human review.
BR03: Timesheet portal authoritative. Classify customer-billable, API-team-billable, internal non-billable; unknown allowed. Do not store real rates. Planned effort and actual hours distinct; no automatic billing. 40 hours/week assumed, configurable; do not infer availability from time zone or task count. Record work hours, holidays, leave and approved exceptions; no leave reasons needed.
BR04: Weekly summaries plus biweekly global/regional management meetings and Tuesday/Friday API meetings; Wednesday meeting purpose unspecified. Configurable calendar, UTC storage and local display. Customer-driven timing may vary; no expectation of constant availability.
BR05: Health independent of stage: blocked if unresolved blocking dependency; at risk if due date threatened by evidence; on hold by explicit owner decision; completed if closed; unknown if insufficient data; otherwise on track only with current evidence. Manual overrides require reason and audit.
BR06: Assign requires authorized actor and eligible assignee; Done closes work item, not automatically engagement; Snooze hides from ordinary feed until timestamp, never suppresses critical escalation; all actions auditable and idempotent. Employee can create/edit own authorized records; manager scope and initiative role checked on server.
BR07: Source records immutable snapshots; local overlays distinct from external status. Duplicate identity by tenant/source/external ID; cross-source matches require explicit confirmation. Source deletion/revocation invalidates cached access.
BR08: Notifications in-app first; email via opt-in adapter after approval; other channels later. No actual external sends in public demo.

## Lifecycle templates
Confirmed custom app: Discovery, Scope and Design > Development > Validation and UAT > Release > Close.
Confirmed consulting: Discovery > Assessment > Solution Devise > Solution Design > Delivery > Handoff > Close.
Confirmed training: Training Identified > Enrollment Planning > Learning in Progress > Practice and Application > Assessment > Certificate, Assessment or Certification > Close.
Proposed internal software: Discovery > Requirements > Design > Development > Testing > Internal Release > Close.
Proposed EDI: Discovery > Mapping > Configuration > Testing > Go-live > Close (validate with specialist).
Proposed collaboration: Request > Assessment > Assignment > Execution > Handoff > Close.
Proposed dashboards: Requirements > Design > Configuration > Validation > Publication > Maintenance.
Proposed events: Proposal > Approval > Planning > Allocation > Registration > Readiness > Execution > Feedback > Close.
Proposed newsletter: Planning > Allocation > Collection > Draft > Aggregation > Review > Design > Approval > Publication > Archive. H1 published; H2 in progress; synthetic equivalents only. Two delegated contributors; no assumption of permanent direct reports. Brand list deduplicated provisionally.
Proposed knowledge management: Identify > Draft > Review > Publish > Maintain. Process improvement: Identify > Assess > Design > Pilot > Rollout > Measure > Close.
Templates versioned; existing engagements retain version; transitions validated and audit recorded. No visual builder in MVP.
