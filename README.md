# Shopsphere Dashboard

A lightweight admin dashboard for Shopsphere — a demo e-commerce analytics app with a Node/Express + MongoDB backend and a React frontend. The project provides real-time analytics via Socket.IO and REST endpoints for aggregated metrics.

## Contents
- `backend/` — Express server, Mongoose models, API routes, socket.io integration
- `frontend/` — React app (Create React App), Material-UI-based dashboard UI
- `database/` — sample data used by seed scripts

## Requirements
- Node.js (>=14)
- npm
- MongoDB (local or hosted). For change streams a replica set is required; the app falls back to periodic polling when change streams are unavailable.

## Environment variables
Create a `.env` file inside `backend/` with at least:

- `MONGODB_URI` — MongoDB connection string
- `PORT` — (optional) port for backend (default 5000)
- `FRONTEND_URL` — allowed origin for socket.io (e.g. `http://localhost:3000`)

Example `.env` (backend):

```
MONGODB_URI=mongodb://localhost:27017/shopsphere
PORT=5000
FRONTEND_URL=http://localhost:3000
```

## Install & run

Backend

```bash
cd shopsphere-dashboard/backend
npm install --legacy-peer-deps
# optional: seed demo users & orders
# node seedOrdersAndCustomers.js
node server.js
```

Frontend

```bash
cd shopsphere-dashboard/frontend
npm install --legacy-peer-deps
npm start
```

Open the frontend at http://localhost:3000 and the backend runs on http://localhost:5000 by default.

## Seeding demo data
The backend includes a seed helper (`backend/seed.js` and `backend/seedOrdersAndCustomers.js`) to create demo users, orders, and customers used by the dashboard. Run the seed script from the backend folder:

```bash
node seedOrdersAndCustomers.js
```

## Notable features
- Real-time analytics via Socket.IO — server emits `analytics` and `newOrder` events to connected clients
- Aggregated endpoints for analytics:
	- `GET /api/orders/analytics/revenue` — total revenue (completed orders)
	- `GET /api/orders/analytics/monthly` — monthly revenue aggregation
	- `GET /api/orders/analytics/top-customers` — top customers by revenue (note: the socket analytics emitter returns customer names; HTTP endpoint may need to be updated to return names as well)

## Code changes made during troubleshooting
- `backend/routes/orders.js` — improved `emitAnalytics` aggregation to include a `$lookup` into the `users` collection so `topCustomers` include the customer's `name` alongside `total`.
- `frontend/src/components/Dashboard.js` — display top customer `name` (fallback to id) and fixed JSX tag nesting issues causing a compile error.

If you want the HTTP `/analytics/top-customers` endpoint to return names the same way, update its aggregation to include the `$lookup` stage (similar to `emitAnalytics`).

## Notes & troubleshooting
- MongoDB change streams require a replica set. If you're running a single-node MongoDB instance the server will log a warning and fallback to a periodic poll that emits analytics every few seconds.
- If you hit CORS or socket connection issues, confirm `FRONTEND_URL` is set correctly in the backend `.env`.
- If the frontend fails to compile, check `frontend/src/components/Dashboard.js` for syntax errors (mismatched JSX tags are the most common cause).

## Development tips
- Use two terminals: one for `backend` and one for `frontend`.
- Backend: `node server.js` (or `npm start` if configured)
- Frontend: `npm start` inside `frontend/`

## Contact
If you need help with further changes (e.g., updating the HTTP analytics endpoint to include names, improving performance, or adding tests), tell me what you'd like next and I can implement it.

