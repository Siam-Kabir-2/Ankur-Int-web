# Future backend plan

This is a sequence of requirements for a separately authorized production phase, not implemented functionality.

1. **Identity and access:** choose an approved identity provider, staff roles, MFA, server-side authorization for every read and command, and auditable account recovery. UI role switching must be removed or confined to a demo.
2. **Published content:** put projects, updates, events, media approvals, source attribution, and verification timestamps behind an editorial workflow. Confirm factual claims, consent, licenses, and current program status before publication.
3. **Donations:** select an approved payment provider and charity account; create server-side intents, validate webhook signatures, protect idempotency, handle refunds and failed charges, and issue receipts only after verified settlement. Never send card or bank credentials through this frontend.
4. **Funds and expenses:** maintain an immutable double-entry or equivalent auditable ledger, fund restrictions, approved allocations, maker/checker review, attachments, disbursements, and payment reconciliation. Define currency and exchange-rate policy.
5. **Events and volunteers:** apply consent, capacity locks, confirmation delivery, retention, data-subject requests, and access limits to personal records.
6. **Reporting and notifications:** derive public figures from approved source records, label reporting periods, schedule publication, and monitor delivery and errors. Prevent draft or private records from appearing publicly.
7. **Operations:** add backups, migration strategy, observability, rate limits, security review, accessibility audit, and environment separation. Agree on ownership, hosting, support, and incident response with Ankur.

The existing typed records and repository contract provide a starting shape. They are not a substitute for production data modeling, organizational policy, or security review.
