# Non-functional requirements
All targets proposed, not measured. Test on documented hardware, network, dataset and service tier; pilot targets not assignment release blockers.

- NFR-001 **Performance:** LCP <=2.5s on representative mobile/desktop, defined network.
- NFR-002 **Search:** p95 <=1s on 500 demo items.
- NFR-003 **API:** p95 <=500ms ordinary reads.
- NFR-004 **AI latency:** p95 <=15s; timeout fallback.
- NFR-005 **Concurrency:** 100 concurrent pilot users, load test later.
- NFR-006 **Scale:** 100k synthetic items pilot test.
- NFR-007 **Availability:** 99.9% future production SLO, not free-tier promise.
- NFR-008 **Security:** Server authorization on every protected operation.
- NFR-009 **Isolation:** Zero cross-tenant reads/writes in tests.
- NFR-010 **Privacy:** Synthetic public data only.
- NFR-011 **Accessibility:** WCAG 2.2 AA target; keyboard and contrast tests.
- NFR-012 **Maintainability:** Domain independent of UI/provider imports.
- NFR-013 **Extensibility:** Add fixture adapter without changing domain.
- NFR-014 **Reliability:** Replay ingestion yields no duplicates.
- NFR-015 **Resilience:** Provider failure leaves core functions usable.
- NFR-016 **Observability:** Request IDs and redacted logs.
- NFR-017 **Audit:** Actor, action, timestamp and before/after state.
- NFR-018 **Portability:** Versioned migrations and documented deploy.
- NFR-019 **Compatibility:** Current major desktop/mobile browsers.
- NFR-020 **AI quality:** >=95% supported factual claims.
- NFR-021 **AI safety:** Zero critical security failures on test set.
- NFR-022 **Cost:** Server quotas and budget cap.
- NFR-023 **Testability:** Critical rules covered by automated tests.
- NFR-024 **Recovery:** Document and test restore in pilot.
- NFR-025 **Concurrency control:** Stale writes rejected, no silent overwrite.
