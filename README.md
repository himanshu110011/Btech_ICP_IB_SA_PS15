# The Angaar Labs

A React/Vite agency website with an Express API and MongoDB-backed portfolio and contact enquiries.
Portfolio seed records are clearly labeled demonstration concepts, not client work or claimed business results.

## Requirements

- Node.js 18 or newer
- MongoDB (local or MongoDB Atlas)

## Setup

Install dependencies from the repository root:

```sh
npm --prefix server install
npm --prefix client install
```

Create local environment files from the examples:

```powershell
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env
```

Set `MONGODB_URI` in `server/.env`. For a local MongoDB instance, a starting value is:

```text
MONGODB_URI=mongodb://127.0.0.1:27017/angaar_labs
```

The API waits for a successful MongoDB connection before listening. `CLIENT_URL` defaults to
`http://localhost:5173`, and the frontend API base defaults to `/api/v1` if
`VITE_API_BASE_URL` is unset.

## Run locally

Start the API in one terminal:

```sh
npm --prefix server run dev
```

Seed the administrator account:

```sh
npm --prefix server run seed
```

Optionally populate the database with published concept projects:

```sh
npm --prefix server run seed:projects
```

Run the frontend in another terminal:

```sh
npm --prefix client run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).
Never commit local `.env` files or real database credentials.

## Public routes

- `/` - Home
- `/about` - About the studio
- `/story` - Studio story and principles
- `/services` - Services
- `/work` - Published projects, industry filters, and pagination
- `/work/:slug` - Published project case study
- `/contact` - Contact form

## API

All endpoints use the `/api/v1` prefix and a JSON response envelope.

- `GET /api/v1/health` - API and database status
- `GET /api/v1/projects` - Published projects (`industry`, `featured`, `page`, and `limit` query parameters)
- `GET /api/v1/projects/:slug` - A published project by slug
- `POST /api/v1/enquiries` - Validate and persist a private contact enquiry

Enquiries are stored in MongoDB only. The application does not send email or expose enquiry-list APIs.

## Admin authentication

The admin login uses a JWT in an httpOnly cookie. The cookie is scoped to the configured client
origin and is not readable by browser JavaScript. Login attempts are limited to 10 per 15 minutes.
There is no public signup or admin management UI.

Set `JWT_SECRET` to a unique random value of at least 32 characters before starting the API.
Set the `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` values used to seed the only admin.
Development defaults are provided in `.env.example`; change the demo password before use and do not
use demo credentials or secrets in production. Keep `AUTH_COOKIE_MAX_AGE_MS` aligned with
`JWT_EXPIRES_IN`. `AUTH_COOKIE_SAME_SITE=none` is only supported in production HTTPS deployments.

Seed or update the administrator:

```sh
npm --prefix server run seed
```

Admin endpoints:

- `POST /api/v1/auth/login` - Validate credentials and set the httpOnly cookie
- `POST /api/v1/auth/logout` - Clear the auth cookie
- `GET /api/v1/auth/me` - Return the authenticated ADMIN identity

The client has `/admin/login` and a protected `/admin` placeholder dashboard. Project and enquiry
management remain out of scope.

## Checks

```sh
npm --prefix server test
npm --prefix client run lint
npm --prefix client run build
```
