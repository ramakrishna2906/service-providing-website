# Arohaforever Services — MERN Stack Platform

End-to-end **MERN** (**M**ongoDB · **E**xpress · **R**eact · **N**ode.js) website for **Arohaforever Services**, a software problem-solving & incident-triage studio. Adapted from the bold purple (`#764DC4`), acid-lime (`#D9F275`), charcoal (`#20222C`), and stipple-grain geometric editorial template.

## Architecture

```text
arohaforever services/
├── package.json              # Root scripts (dev, build, start, seed)
├── server/                   # Node.js + Express + MongoDB (Mongoose) API
│   ├── server.js             # Express entry point, Helmet, CORS, rate limit, SPA serving
│   ├── seed.js               # Seeds services, case studies, demo ticket & admin account
│   ├── config/db.js          # Mongoose connection helper
│   ├── models/               # Service, CaseStudy, Ticket, Subscriber, User
│   ├── middleware/           # JWT auth (optionalAuth / requireAdmin) & error handler
│   ├── routes/               # services, cases, tickets, estimate, newsletter, auth
│   └── uploads/              # Uploaded ticket logs & screenshots (Multer, max 10 MB)
└── client/                   # React 18 + Vite Frontend
    ├── public/assets/        # Stipple-grain editorial SVGs (hero-engineer, team-collab)
    └── src/
        ├── api/client.js     # Fetch client with JWT bearer & FormData support
        ├── data/             # Categories, pricing tiers, FAQ & offline preview fallback
        ├── components/       # Modular UI sections, modals & Ticket Portal drawer
        ├── styles.css        # Full responsive design system
        └── App.jsx           # Root app state & REST API integration
```

## Quick Start

### 1. Install Dependencies
Run from the project root:

```bash
npm install
npm --prefix server install
npm --prefix client install
```

### 2. Configure Environment Variables
Copy `server/.env.example` to `server/.env` and set your MongoDB connection string (local MongoDB Community Server or MongoDB Atlas):

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/arohaforever_services
JWT_SECRET=replace_with_a_long_random_secret_string
CORS_ORIGIN=http://localhost:5173
ADMIN_NAME=Arohaforever Admin
ADMIN_EMAIL=admin@arohaforever.services
ADMIN_PASSWORD=ArohaAdmin2026!
```

### 3. Seed Sample Data & Admin Account
```bash
npm run seed
```
This idempotently inserts:
- 6 software problem-solving services
- 4 post-mortem case studies
- 1 demo ticket (`ARF-2026-1042`)
- 1 default admin user (`admin@arohaforever.services` / `ArohaAdmin2026!`)

### 4. Run Development Servers
```bash
npm run dev
```
- **React (Vite):** http://localhost:5173 (proxies `/api` to port `5000`)
- **Express API:** http://localhost:5000/api/health

### 5. Production Build & Single-Server Start
```bash
npm run build
npm start
```
Express automatically serves `client/dist` alongside the `/api/*` endpoints on `http://localhost:5000`.

## REST API Endpoints

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Server & MongoDB connection status |
| `GET` | `/api/services?category=&q=` | Public | Filter & search services |
| `GET` | `/api/services/:slug` | Public | Service scope details |
| `GET` | `/api/cases` | Public | List rescue case studies |
| `POST` | `/api/estimate` | Public | Diagnostic SLA & cost estimator |
| `POST` | `/api/tickets` | Public | Create ticket (JSON or multipart file upload via Multer) |
| `GET` | `/api/tickets?ids=&email=&status=` | Public / Admin | Clients view their tickets (by ID/email + demo); admins see all |
| `GET` | `/api/tickets/:ticketId` | Public | Fetch single ticket |
| `POST` | `/api/tickets/:ticketId/comments` | Public / Admin | Post client or engineer follow-up comment |
| `PATCH` | `/api/tickets/:ticketId/status` | **JWT Admin/Engineer** | Update status (`Open` / `In Progress` / `Resolved`) |
| `DELETE` | `/api/tickets/:ticketId` | **JWT Admin/Engineer** | Delete ticket & cleanup attachment |
| `POST` | `/api/newsletter` | Public | Subscribe email to Engineering Notes |
| `POST` | `/api/auth/login` | Public | Obtain JWT token for engineer/admin portal |
| `GET` | `/api/auth/me` | **JWT Admin/Engineer** | Verify current authenticated session |

## Security Notes
- Uses `helmet`, `cors`, `express-rate-limit`, `bcryptjs` password hashing, and JWT bearer auth.
- Multer restricts ticket uploads to `.log`, `.txt`, `.json`, `.png`, `.jpg`, `.jpeg`, `.pdf` (max 10 MB).
- Change `JWT_SECRET` and `ADMIN_PASSWORD` in `server/.env` before deploying to production.
