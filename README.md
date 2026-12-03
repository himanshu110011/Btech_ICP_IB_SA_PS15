"# The Angaar Labs Website

## Project API

The backend is in `server/` and exposes the public project API at
`/api/v1/projects`. It requires Node.js and MongoDB.

1. Run `npm install` from the repository root.
2. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`.
3. Start the API with `npm start --workspace=server`.
4. Run `npm run seed:projects` to add development-only sample concepts.
5. Run `npm test` for the backend tests.

See [docs/API.md](docs/API.md) for the public API contract and response fields."
