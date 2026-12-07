# Angaar Labs - PS GX | Team 15

## Team

| Name | Roll No. | GitHub | Primary responsibility |
| --- | --- | --- | --- |
| Ishaan Varshney | 2415000703 | [Repository](https://github.com/himanshu110011/Btech_ICP_IB_SA_PS15) | Frontend and backend |
| Sudarshan Agrawal | 2415001603 | [Repository](https://github.com/himanshu110011/Btech_ICP_IB_SA_PS15) | Backend |
| Jeetesh Thakur | 2415000731 | [Repository](https://github.com/himanshu110011/Btech_ICP_IB_SA_PS15) | Frontend |
| Himanshu Upadhyay | 2415000692 | [Repository](https://github.com/himanshu110011/Btech_ICP_IB_SA_PS15) | Frontend |

## Live Links

- Frontend: https://btech-icp-ib-sa-ps15.vercel.app
- Backend: https://btech-icp-ib-sa-ps15.onrender.com
- Demo Video: https://drive.google.com/file/d/1ulpO-KTZLcBHcgvQofAWo76W54HehRGQ/view?usp=sharing
## Tech Stack

React, Vite, Tailwind CSS, Node.js, Express, MongoDB, Mongoose, JWT

## Features

- [x] Responsive agency website
- [x] Public Home, About, Story, Services, Work, Project, Contact, and Admin routes
- [x] Published project listing with industry filters and pagination
- [x] Published project case study pages
- [x] Contact enquiry submission stored in MongoDB
- [x] Administrator login using JWT and an httpOnly cookie
- [x] Protected administrator dashboard
- [ ] Project and enquiry management UI (not implemented)

## Architecture

The React/Vite frontend communicates with an Express REST API. The API validates requests,
uses MongoDB with Mongoose for persistence, and authenticates administrators with JWT cookies.

```text
Browser
  |
  | HTTP/JSON
  v
React Vite Client
  |
  | /api/v1
  v
Express API
  |
  | Mongoose
  v
MongoDB
```

## Local Setup

1. Clone the repository:

```sh
git clone https://github.com/himanshu110011/Btech_ICP_IB_SA_PS15.git
cd Btech_ICP_IB_SA_PS15
```

2. Install dependencies and copy environment examples:

```powershell
npm --prefix server install
npm --prefix client install
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env
```

3. Set `MONGODB_URI` and `JWT_SECRET` in `server/.env`.

4. Start the backend:

```sh
npm --prefix server run dev
```

5. Seed the administrator and start the frontend:

```sh
npm --prefix server run seed
npm --prefix client run dev
```

Open `http://localhost:5173`.

## Test Credentials

```text
Admin Name: Angaar Labs Admin
Admin Email: admin@demo.com
Admin Password: AngaarAdmin2026
Role: admin
```

## API Documentation

All endpoints use the `/api/v1` prefix.

- `GET /api/v1/health` - API and database status
- `POST /api/v1/auth/login` - Log in and set the administrator cookie
- `POST /api/v1/auth/logout` - Clear the administrator cookie
- `GET /api/v1/auth/me` - Get the authenticated administrator
- `GET /api/v1/projects` - List published projects
- `GET /api/v1/projects/:slug` - Get a published project by slug
- `POST /api/v1/enquiries` - Submit a contact enquiry

## Checks

```sh
npm --prefix server test
npm --prefix client run lint
npm --prefix client run build
```
