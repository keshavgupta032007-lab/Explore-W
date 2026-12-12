# Explore-W DBMS Viva

**Project introduction:** Explore-W is an international travel booking demo. The original multipage HTML/CSS/JS and React frontend displays six categories. Express receives Fetch API requests, verifies a JWT cookie, validates input and uses mysql2 to connect to MySQL. The database stores users, catalogue, bookings, payments and favorites.

| Question | Short answer |
|---|---|
| What is DBMS? | Software to store, retrieve, update and control structured data; MySQL is our relational DBMS. |
| What is the backend? | Server-side logic that validates requests, authenticates users and performs database operations. |
| What is REST API? | HTTP endpoints returning resources as JSON, using methods such as GET, POST, PUT, PATCH and DELETE. |
| Why mysql2/promise? | Async/await database access, pooling and parameterized queries. |
| What is a primary key? | Unique identifier, e.g. bookings.id. |
| What is a foreign key? | A reference to a valid parent record, e.g. bookings.user_id references users.id. |
| Why normalize? | Reduce repeated account and service information; improve consistency. |
| 1NF? | Atomic fields and separate package highlight rows. |
| 2NF? | Non-key fields depend on the full key, e.g. availability depends on service and date. |
| 3NF? | Core entities avoid transitive dependencies; price snapshots and totals are intentional historical/derived values. |
| Functional dependency? | A key determines other attributes, e.g. service ID determines service name. |
| What is a view? | Stored SELECT definition, e.g. user_booking_summary. |
| What is a stored procedure? | Named SQL program with parameters, e.g. create_booking and cancel_booking. |
| What is a stored function? | Returns one value, e.g. calculate_booking_total. |
| What is a trigger? | Automatically runs on table changes; audit triggers insert booking logs. |
| What is a cursor? | Processes query results one row at a time, e.g. booking_report. |
| What is an index? | Data structure that speeds searches at the cost of storage/write overhead. |
| INNER vs LEFT JOIN? | Inner returns matches; left also returns unmatched left records. |
| GROUP BY vs HAVING? | Group rows; HAVING filters groups after aggregation. |
| What is a transaction? | A logical unit of operations; all booking changes commit or roll back together. |
| Explain ACID. | Atomicity: all or none; consistency: constraints and valid inventory; isolation: locks protect concurrent booking; durability: committed InnoDB changes persist. |
| How prevent overbooking? | Lock service and date availability, check remaining, update within the transaction. |
| How prevent double cancellation? | Lock booking row and only restore units if status was Confirmed. |
| Why save price snapshots? | Price changes in the catalogue must not change historical bookings. |
| What is DCL? | GRANT and REVOKE control database privileges; app user cannot directly modify bookings or payments. |
| How store passwords? | bcrypt salted hashes, never plaintext. |
| What is JWT? | Signed token with expiration; identity is taken from verified subject claim. |
| Why HttpOnly cookie? | JS cannot directly read the session cookie, reducing token theft through scripts. |
| What is CSRF? | A cross-site request using the user's cookies; exact Origin, JSON and custom header checks block cross-origin mutations. |
| How prevent SQL injection? | Parameterized queries; table names selected from a fixed whitelist. |
| How protect user bookings? | Every list/cancel operation uses authenticated user ID; no client-supplied owner ID. |
| What is a connection pool? | Reusable connections rather than opening one per query. |
| What is Fetch API? | Browser API for asynchronous HTTP requests. |
| Is payment real? | No; demo payment references and statuses only. |
| Is availability live? | No; 20 demonstration units per service/date. |

## Demo sequence
1. Run health check, then signup and login.
2. Show users table (show only id/name/email or password hash format, not real personal data).
3. Open flights, apply search and price filter, select booking, add insurance, save.
4. Show bookings, payments, availability and audit logs in Workbench.
5. Open My Trips, cancel and show restored inventory and audit log.
6. Explain views, function, cursor, indexes and DCL using queries.sql.
7. Open packages, save a favorite, log out and log in to demonstrate persistence.

## PBE-III frontend extension
- Why HashRouter? Route within existing HTML pages without changing server paths or converting all 14 pages to SPA. Booking route reads a dynamic service ID; the My Trips parent loads account bookings once and child routes receive them via Outlet context.
- Why Context API? FavoritesProvider supplies common IDs and mutation function to home/package React components. useContext reads shared state; MySQL retains it across page loads.
- Why useCallback and useMemo? Stabilize mutation/filter handlers and avoid recalculating filtered arrays unnecessarily. useRef guards in-flight favorite actions and holds form references. React.memo can skip card rendering with unchanged props.
- Why lazy loading? Dynamic import loads only the current page chunk; Suspense shows a fallback; error boundary handles chunk/component failure. ES modules allow code splitting.
- What is a controlled form? React state drives input value and onChange updates state; validation blocks invalid submission. Profile uses labelled inputs and responsive Grid.
- Difference between unit, UI and integration tests? Pure function logic vs component behavior with mocked API vs real Express/MySQL interactions. State which tests you actually ran.
