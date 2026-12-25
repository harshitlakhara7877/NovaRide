# NovaRide

A full-stack ride-booking app. Passengers search for a route, compare fares and book a ride. Captains accept rides, verify the passenger's OTP and share their live location.

## Screenshots

| Home | Route on the live map |
|---|---|
| ![NovaRide home page](docs/screenshots/home.jpg) | ![Pickup and destination with the driving route drawn on the map](docs/screenshots/route.jpg) |

| Login | Captain dashboard |
|---|---|
| ![Login page for passengers and captains](docs/screenshots/login.jpg) | ![Captain dashboard with the Go Online button](docs/screenshots/captain-dashboard.jpg) |

## What it solves

Booking a local ride often means haggling over the fare and guessing when the driver will arrive. NovaRide puts the whole trip in one place:

- **Clear fares:** passengers see bike, auto and car prices before they book.
- **Less waiting blind:** passengers can follow the captain's live location and ETA.
- **Safer pickups:** a ride starts only after the captain enters the passenger's OTP.
- **Simple work for captains:** they see ride requests that match their vehicle and move each ride from pickup to completion.

## Tech stack

| Area | Technology |
|---|---|
| Frontend | React 19, Vite, React Router, Tailwind CSS, GSAP, Lucide icons |
| Maps | Mapbox GL and the Mapbox search and directions APIs |
| Backend | Node.js, Express 5, express-validator |
| Database | MongoDB with Mongoose |
| Real time | Socket.IO |
| Authentication | JWT, bcryptjs |

## Authentication flow

```text
Signup/Login
      │
      ▼
 Backend validates data
      │
      ▼
 Password hashed using bcrypt
      │
      ▼
 JWT Token generated
      │
      ▼
 Token stored in browser
      │
      ▼
 Protected routes accessible
```

At signup the password is hashed before it is saved. At login it is compared with the saved hash. Logging out blacklists the token.

## Project structure

```text
NovaRide/
├── frontend/
│   ├── public
│   ├── src
│   │   ├── pages
│   │   ├── components
│   │   ├── services
│   │   ├── utils
│   │   ├── assets
│   │   └── App.jsx
│   └── .env.example
│
├── backend/
│   ├── src
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   ├── services
│   │   ├── socket
│   │   ├── config
│   │   └── app.js
│   ├── server.js
│   └── .env.example
│
├── docs/
│   └── screenshots
│
├── .env.example
├── .gitignore
└── README.md
```

Each app has its own `package.json`. Install and run them separately.

## Requirements

- Node.js 22.12 or newer
- MongoDB, either running locally or on MongoDB Atlas
- A Mapbox public token (https://account.mapbox.com) for maps, search and routes

## Installation

Run these from the project root.

```bash
npm ci --prefix backend
npm ci --prefix frontend
```

Create the environment files:

```bash
# macOS, Linux or Git Bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

```powershell
# Windows PowerShell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

The root `.env.example` lists every variable for reference. The apps read only `backend/.env` and `frontend/.env`.

Then fill in the values.

**`backend/.env`**

| Variable | Required | Purpose |
|---|---|---|
| `DB_URL` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Long random string that signs login tokens |
| `PORT` | No | API port, `4000` by default |
| `CLIENT_URL` | No | Frontend address allowed by CORS and Socket.IO, `http://localhost:5173` by default |

**`frontend/.env`**

| Variable | Required | Purpose |
|---|---|---|
| `VITE_API_URL` | Yes | Backend address for the API and Socket.IO, `http://localhost:4000` locally |
| `VITE_MAPBOX_TOKEN` | Yes | Mapbox public token |

## Running

Use two terminals, both in the project root.

```bash
# Terminal 1: backend at http://localhost:4000
npm run dev --prefix backend
```

```bash
# Terminal 2: frontend at http://localhost:5173
npm run dev --prefix frontend
```

The backend is ready when it prints `MongoDB connected successfully` and `Server running at http://localhost:4000`.

| Command | What it does |
|---|---|
| `npm start --prefix backend` | Runs the backend without auto-restart |
| `npm run build --prefix frontend` | Builds the frontend into `frontend/dist` |
| `npm run preview --prefix frontend` | Serves the built frontend on port 4173 (set `CLIENT_URL` to match) |
| `npm run lint --prefix frontend` | Lints the frontend |

## API

| Method | Endpoint | Login |
|---|---|---|
| POST | `/users/signup`, `/users/login` | None |
| GET | `/users/profile` | Passenger |
| POST | `/users/logout` | Passenger |
| POST | `/captains/signup`, `/captains/login` | None |
| GET | `/captains/profile` | Captain |
| POST | `/captains/logout` | Captain |
| GET | `/location/search?q=` | None |
| POST | `/rides/fare` | None |
| POST | `/rides/create` | Passenger |
| GET | `/rides/current`, `/rides/history` | Passenger |
| GET | `/rides/available` | Captain |
| PATCH | `/rides/:rideId/accept`, `/rides/:rideId/status` | Captain |
| POST | `/rides/:rideId/verify-otp` | Captain |

Protected endpoints need an `Authorization: Bearer <token>` header.

Socket.IO clients connect with `auth: { token, role }`, where `role` is `user` or `captain`. The events are `ride:join`, `captain:location` and `user:location`.

## Troubleshooting

- **CORS error:** `CLIENT_URL` must exactly match the address in the browser, including the port. If port 5173 is busy, Vite picks another one.
- **Requests go to `/undefined/...`:** `frontend/.env` is missing `VITE_API_URL`. Restart Vite after changing it.
- **`MongoDB connection failed`:** check `DB_URL`, and on Atlas check that your IP address is allowed.

## Current limitations

- Edit Profile does not save changes yet.
- The wallet balance is stored only in the browser, and only cash is available as a payment method.
- Safety Center, Notifications, Help and Settings open a Coming Soon page.

## Secrets

`.env` files are ignored by Git. Commit only the `.env.example` templates, and never put real values in them.
