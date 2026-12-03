# Angaar Labs

Monorepo foundation for the Angaar Labs React, Express, and MongoDB application.

## Structure

- `client/`: React + Vite + Tailwind frontend
- `server/`: Node.js + Express + Mongoose backend
- `docs/API.md`: API contract (auth + projects)

## Setup

1. Copy `server/.env.example` to `server/.env` and replace placeholder values. `MONGO_URI` (or `MONGODB_URI`) must contain your MongoDB connection string.
2. Copy `client/.env.example` to `client/.env`.
3. Install dependencies:
   ```powershell
   npm install --prefix client
   npm install --prefix server