# Angaar Labs

Monorepo foundation for the Angaar Labs React, Express, and MongoDB application.

## Structure

- `client/`: React + Vite + Tailwind frontend
- `server/`: Node.js + Express + Mongoose backend
- `docs/API.md`: authentication API contract

## Setup

1. Copy `server/.env.example` to `server/.env` and replace placeholder values. `MONGO_URI` (or `MONGODB_URI`) must contain your MongoDB connection string.
2. Copy `client/.env.example` to `client/.env`.
3. Install dependencies:
   ```powershell
   npm install --prefix client
   npm install --prefix server
   ```
4. Seed the administrator:
   ```powershell
   npm run seed:admin --prefix server
   ```
5. Start both applications:
   ```powershell
   npm run dev --prefix server
   npm run dev --prefix client
   ```

The frontend runs at `http://localhost:5173`; the API runs at `http://localhost:5000`.

## Security

- JWTs are stored only in the `angaar_token` httpOnly cookie.
- Passwords use bcrypt with a 12-round cost.
- Protected frontend and backend routes require an active ADMIN session.
- Never commit `.env` files or credentials.
