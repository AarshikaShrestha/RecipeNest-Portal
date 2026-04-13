# Recipe Nest

## Quickstart (Windows)

Double-click `start-app.bat` — it opens both servers automatically.

Then open: **http://localhost:5173**

---

## Manual Start

Open TWO separate terminals:

**Terminal 1 — Backend:**
```
cd recipe-nest-backend
node src/server.js
```

**Terminal 2 — Frontend:**
```
cd recipe-nest-frontend
npm run dev
```

---

## First Time Setup (DB)

Run once to create tables and seed data:
```
cd recipe-nest-backend
node src/db/setup.js
```

---

## Test Accounts

| Role     | Email                   | Password     |
|----------|-------------------------|--------------|
| Admin    | admin@recipenest.com    | admin123     |
| Chef     | marco@recipenest.com    | password123  |
| Customer | customer@recipenest.com | customer123  |

---

## Ports
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
