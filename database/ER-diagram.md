# Explore-W ER diagram

```mermaid
erDiagram
 USERS ||--o{ BOOKINGS : owns
 SERVICES ||--o{ AVAILABILITY : offers
 AVAILABILITY ||--o{ BOOKINGS : reserves
 USERS ||--o{ FAVORITES : saves
 SERVICES ||--o{ FAVORITES : saved_as
 USERS ||--o{ CONTACT_MESSAGES : sends
 BOOKINGS ||--|| PAYMENTS : simulated_payment
 BOOKINGS ||--o{ BOOKING_LOGS : audited
 SERVICES ||--o| FLIGHTS : details
 SERVICES ||--o| HOTELS : details
 SERVICES ||--o| TRAINS : details
 SERVICES ||--o| BUSES : details
 SERVICES ||--o| CABS : details
 SERVICES ||--o| HOLIDAY_PACKAGES : details
 HOLIDAY_PACKAGES ||--o{ PACKAGE_HIGHLIGHTS : contains
 USERS {
  bigint id PK
 }
 SERVICES {
  varchar id PK
 }
 AVAILABILITY {
  varchar service_id PK,FK
 date travel_date PK
 }
 BOOKINGS {
  char id PK
 bigint user_id FK
 varchar service_id FK
 date travel_date FK
 }
 PAYMENTS {
  char id PK
 char booking_id FK,UK
 }
 FAVORITES {
  bigint user_id PK,FK
 varchar service_id PK,FK
 }
 CONTACT_MESSAGES {
  bigint id PK
 bigint user_id FK
 }
 BOOKING_LOGS {
  bigint id PK
 char booking_id FK
 }
 FLIGHTS {
  varchar service_id PK,FK
 }
 HOTELS {
  varchar service_id PK,FK
 }
 TRAINS {
  varchar service_id PK,FK
 }
 BUSES {
  varchar service_id PK,FK
 }
 CABS {
  varchar service_id PK,FK
 }
 HOLIDAY_PACKAGES {
  varchar service_id PK,FK
 }
 PACKAGE_HIGHLIGHTS {
  varchar service_id PK,FK
 int position PK
 }
 NEWSLETTER_SUBSCRIBERS {
  bigint id PK
 varchar email UK
 }
```

Each service has one category-specific child row (enforced by the seed and catalogue writer conventions; the DB FKs enforce a valid parent, not exclusive category membership). Newsletter subscribers are independent email subscriptions. Each booking reserves a specific service/date row and references its owner. Payment uniqueness enforces at most one payment per booking; the transaction always creates one.

## Functional dependencies and normalization
- Users: id → name, email, phone, password_hash; email is an alternate candidate key.
- Services: id → category, name, country, price, rating, image. Child detail tables: service_id → category-specific fields. Highlights: (service_id, position) → highlight.
- Availability: (service_id, travel_date) → capacity, remaining. Favorites: (user_id, service_id) → created_at.
- Booking: id → user_id, service_id, travel_date, primary traveller details, guests, insurance, price snapshot, reserved_units, status. Payment: id → booking_id, amount, status; booking_id is unique.
- 1NF: one value per column; repeating package highlights are separated. Amenities are preserved as one display-description field, not a queryable list of individual amenities.
- 2NF: all non-key attributes depend on the whole key, especially date availability and favorites.
- 3NF: user account and service attributes are kept in separate relations rather than copied into bookings. Category-specific attributes depend on service_id. Booking traveller details are transaction-time input, not account profile copies. Price snapshots, total, insurance_amount, reserved_units, availability remaining and payment amount are intentional derived/historical values for integrity and auditing; a strictly minimal 3NF design could derive some of these instead. Procedures maintain these together. The schema is normalized in its core entities, with these explicit controlled redundancies.
- Lossless join: a category detail joins its service via its primary/foreign key. Dependency preservation: local keys and constraints preserve core functional dependencies; transaction-wide invariants require procedures and foreign keys.
