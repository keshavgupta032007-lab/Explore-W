# PBE-III rubric alignment — 11 December 2026
Source: Rubrics PBEIII B2025 AIML.pdf, Front End Engineering-II (25CSE0203), project evaluation III, pages 1–2. This is an evidence map, not an awarded score.

| Criterion | Max | Implemented evidence | Remaining verification |
|---|---:|---|---|
| UI Design, Responsive Styling & Core JavaScript | 8 | 14 original HTML pages, semantic markup, CSS Grid/Flexbox, mobile-first profile fields, ES modules, spread/destructuring, async/await, event handlers | Run original pages on mobile and desktop; demonstrate theme and keyboard use |
| React Architecture, Components, Routing & State Management | 10 | JSX, reusable cards/forms, props, composition, useState/useEffect/useRef/useMemo/useCallback/useContext, FavoritesContext, nested dynamic booking and trip routes, controlled profile/booking/search/contact forms | Verify route navigation and form behavior after install |
| REST API Integration & Asynchronous Workflows | 5 | Existing Fetch wrapper, catalog/favorites/profile/booking/trips/contact requests, authenticated sessions, loading/error/empty states and retry | Run API integration with actual DB |
| Testing, Code Quality, GitHub Practices & Deployment | 7 | 13 executed pure JS/unit tests; Vitest/RTL tests authored, stable ES module entry + lazy chunks, CI workflow, same-origin Express production mode, Dockerfile, setup guide | Install, run UI tests/build/audit, push regular genuine commits, deploy and verify live URL |
| Individual Technical Viva and Contribution | 5 | Existing VIVA.md and this evidence map; specific demonstration paths | Every member explains code and genuine own contribution |
| Project Presentation | 5 | Demo outline below | Prepare presentation and demonstrate live |
| Total | 40 | All code-oriented rubric areas addressed in source | Marks depend on actual evaluation |

## Architecture
```mermaid
flowchart TD
 A[14 HTML pages] --> B[React ES module entry]
 B --> C[Lazy page components]
 C --> D[Context and nested route outlets]
 C --> E[Fetch API]
 E --> F[Express auth and validation]
 F --> G[MySQL transactions and tables]
 G --> F --> E --> C
```
The design remains a multi-page website, not a wholesale SPA conversion. HashRouter is scoped to booking and trips; ordinary navbar links remain HTML links. FavoritesContext is shared within each React mount, and MySQL persists favorites between HTML pages. The HTML session guard and server authorization protect private data. Unknown route/booking IDs have fallback UI.

## Presentation outline (5 marks)
1. Problem and objectives: a unified demo travel booking site, no real payments or live provider inventory.
2. Show original UI and responsive profile; explain CSS Grid, Flexbox and controlled inputs.
3. Show booking dynamic route and nested My Trips detail, Context provider and REST requests.
4. Show MySQL booking and cancellation flow, test results and production build chunks.
5. Explain actual GitHub contributions, deployment status, limitations, and answer questions.

Do not invent GitHub history, live deployment, or individual contributions. The rubric explicitly warns against directly submitting AI-generated work without significant personal contribution. Each member should own and explain changes and document genuine commit history.
