# Architecture

The App Router under `src/app` groups public, donor, and organization routes. `src/features` holds page-level interactions and their local UI. `src/components` holds shared layout and controls. `src/domain` contains typed records, validation schemas, calculations, and business rules. `src/data/seed.ts` separates source-based project summaries from visibly illustrative sample transactions and events.

`DemoProvider` exposes one `DemoRepository`. Components subscribe through `useSyncExternalStore`, so project edits, donations, fund allocations, and event registrations are reflected across views. The repository validates each state update with Zod and persists the non-sensitive demo state in localStorage. `src/domain/rules.ts` computes totals, balances, and selectors; views do not own independent financial totals. Storage is an interaction aid, not a security or audit boundary.

The UI treats published facts, pending verification, and demonstration records differently. Source-backed initiatives link to original pages and use an unverified current status. Locally authored projects and transactions are marked as demonstrations. Donation and inquiry forms keep personal input only in transient React state; stored donation records use a sample donor identifier. All privileged actions and role choices are simulated in the client.

Server Components supply route shells and metadata; client components are confined to interactive features and the repository provider. Local font and photo assets avoid runtime dependencies on third-party media services. Motion is isolated in small client leaves and respects `prefers-reduced-motion`.

Future production work can replace the repository adapter with server-backed queries and commands while preserving the domain types and presentation components. Actual authorization, payment confirmation, reconciliation, and publishing gates must live on the server. This demo has none of those controls.
