# Angaar Labs API

Base URL: `http://localhost:5000/api/v1`

## Health

`GET /health`

Response:

```json
{ "success": true, "message": "Angaar Labs API is running" }
```

## Login

`POST /auth/login`

```json
{ "email": "admin@example.com", "password": "your_password" }
```

Successful response:

```json
{
  "success": true,
  "message": "Login successful",
  "user": { "id": "user_id", "name": "Angaar Admin", "email": "admin@example.com", "role": "ADMIN" }
}
```

The backend sets the `angaar_token` JWT cookie. It is `httpOnly`, restricted to `/`, uses `lax` cookies in development and `secure`/`none` cookies in production, and has a one-day expiry.

## Current session

`GET /auth/me`

Requires the authentication cookie. Returns `401` when missing, invalid, expired, inactive, or not an active ADMIN.

```json
{ "success": true, "user": { "id": "user_id", "name": "Angaar Admin", "email": "admin@example.com", "role": "ADMIN" } }
```

## Logout

`POST /auth/logout`

Requires the authentication cookie and clears `angaar_token`.

```json
{ "success": true, "message": "Logout successful" }
```

## Client configuration

Axios must use `withCredentials: true` and `VITE_API_BASE_URL=http://localhost:5000/api/v1`. CORS allows only `CLIENT_URL` and credentials.

Login is limited to 10 requests per 15 minutes per IP. State-changing requests are rejected when an explicit Origin header differs from `CLIENT_URL`.

## Errors

```json
{ "success": false, "message": "Error description" }
```
