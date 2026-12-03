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

Optionally populate the database with published concept projects:

```sh
npm --prefix server run seed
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
Admin login and project management are not included in this MVP.

## Checks

```sh
npm --prefix server test
npm --prefix client run lint
npm --prefix client run build
```
