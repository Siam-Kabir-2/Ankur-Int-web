# Domain model

`src/domain/models.ts` defines the Zod schemas and TypeScript types. `DemoState` is the validated aggregate stored by the local repository.

| Record | Relationship and purpose |
| --- | --- |
| Project | Identified by ID and slug; carries category, status, source, verification marker, optional target, and milestones. |
| Donation | References a project or the general fund and a sample donor ID; stores cents, frequency, simulated status, and display preferences. |
| Fund and allocation | Allocations reference a fund and project; remaining sample balance is derived from opening cents and allocations. |
| Expense | References a project and moves through sample review states. |
| Project update | References a project and is Draft, Scheduled, or Published; source-based and demo entries have distinct labels. |
| Community event and registration | Registration references an event; remaining sample capacity is derived from registrations. |
| Volunteer and preferences | Local anonymous interest/assignment records and non-sensitive demo choices. |
| Activity | Bounded local action log used for the presentation workspace. |

Categories and statuses are closed unions. Currency is stored as integer cents, then formatted for display. Selectors in `src/domain/rules.ts` calculate totals, filter records, and enforce demo fund restrictions. The Education Fund restriction is an illustrative client rule; a future service must enforce approved restrictions independently.

Organization, donor, campaign, sponsorship, impact, report, and notification interfaces also describe future domain concepts. They do not imply that corresponding backend services exist today.
