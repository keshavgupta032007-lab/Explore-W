# REST API — Explore-W

Base URL: `http://localhost:5173/api` (Vite proxy); backend binds to `127.0.0.1:5001`. JSON responses. All routes except health, registration, login and logout require an authenticated cookie. Mutations require an exact Origin matching FRONTEND_URL, `Content-Type: application/json`, and `X-Explore-W: 1`. No cross-origin CORS. Use a cookie jar for testing; never publish it.

| Method and path | JSON body / response | Success |
|---|---|---|
| GET /health | `{status:"ok",database:"connected"}` | 200 |
| POST /auth/register | `{name,email,phone,password}` → `{id,name,email,phone}` | 201 |
| POST /auth/login | `{email,password,remember:false}` → user + Set-Cookie | 200 |
| POST /auth/logout | `{}` → `{ok:true}` and clears cookie | 200 |
| GET /auth/me | User object without password | 200 |
| GET /services/flights, /hotels, /trains, /buses, /cabs, /packages (each under /services) | Array of original card objects with stable id | 200 |
| GET /services/item/:id | `{service:"flights",item:{id,name,price,...}}` | 200 |
| GET /services/item/:id/availability?date=YYYY-MM-DD | `{date,capacity,remaining,demo:true}` | 200 |
| POST /bookings | `{serviceId,name,phone,email,date,guests,insurance,requests}` → booking with server total and simulated payment | 201 |
| GET /bookings | Array of current user's bookings | 200 |
| PATCH /bookings/:id/cancel | `{}` → booking with `status:"Cancelled"` | 200 |
| GET /profile | User object | 200 |
| PUT /profile | `{name,email,phone}` → updated user | 200 |
| GET /favorites | Array of service ID strings | 200 |
| POST /favorites | `{serviceId}` → `{ok:true}` | 201 |
| DELETE /favorites/:id | `{}` → `{ok:true}` | 200 |
| POST /contact | `{name,email,message}` → `{ok:true}` | 201 |
| POST /newsletter | `{email}` → `{ok:true}` | 201 |

Errors: 400 invalid body, 401 missing/invalid credentials, 403 invalid CSRF origin/header, 404 missing service or user-owned booking, 409 duplicate record or insufficient inventory, 429 auth rate limit, 500 unexpected server/DB error, 503 failed health check. Error payload generally `{error:"message"}`. No SQL errors or credentials returned for unexpected errors. Health has its own status payload.

## cURL commands (macOS zsh/bash)

Run both servers and choose a new email if repeating registration. The password below is an illustrative test input, not a built-in account. Use a different password for your actual account.

```sh
BASE=http://localhost:5173/api
ORIGIN=http://localhost:5173
JAR=$(mktemp)
mutate() { curl -sS -b "$JAR" -c "$JAR" -H "Origin: $ORIGIN" -H 'X-Explore-W: 1' -H 'Content-Type: application/json' -X "$1" "$BASE$2" -d "$3"; echo; }
get() { curl -sS -b "$JAR" "$BASE$1"; echo; }
get /health
mutate POST /auth/register '{"name":"Demo Traveller","email":"demo@example.invalid","phone":"9876543210","password":"ExampleTest2026!"}'
mutate POST /auth/login '{"email":"demo@example.invalid","password":"ExampleTest2026!"}'
get /auth/me
get /services/flights
get /services/hotels
get /services/trains
get /services/buses
get /services/cabs
get /services/packages
get /services/item/flights-001
DATE=$(date -v+7d +%F)
get "/services/item/flights-001/availability?date=$DATE"
mutate POST /bookings "{\"serviceId\":\"flights-001\",\"name\":\"Demo Traveller\",\"email\":\"demo@example.invalid\",\"phone\":\"9876543210\",\"date\":\"$DATE\",\"guests\":2,\"insurance\":true,\"requests\":\"\"}"
get /bookings
# Copy actual booking ID from previous output:
BOOKING_ID=replace-with-actual-booking-id
mutate PATCH "/bookings/$BOOKING_ID/cancel" '{}'
get /profile
mutate PUT /profile '{"name":"Demo Traveller","email":"demo@example.invalid","phone":"9876543210"}'
mutate POST /favorites '{"serviceId":"dubai-explorer"}'
get /favorites
mutate DELETE /favorites/dubai-explorer '{}'
mutate POST /contact '{"name":"Demo Traveller","email":"demo@example.invalid","message":"Hello Explore-W"}'
mutate POST /newsletter '{"email":"demo@example.invalid"}'
mutate POST /auth/logout '{}'
get /bookings # expected 401
rm -f "$JAR"
```

Example booking response (illustrative UUIDs, service price from DB):

```json
{"id":"<uuid>","name":"Demo Traveller","date":"2030-01-01","guests":2,"service":"flights","item":{"id":"flights-001","name":"Air India","price":35999},"total":73996,"status":"Confirmed","payment_reference":"<uuid>","payment_status":"DemoPaid"}
```

The backend ignores any client-supplied total. A date begins with 20 demo booking units; hotels/cabs use one unit per booking and other categories use one per traveller. Cancellation is idempotent. The availability endpoint is advisory until the stored procedure obtains the lock.
