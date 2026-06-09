# Connect Web Backend

This backend is a simple Express server used to provide provider data, bookings, messages, and review endpoints for the Connect web frontend.

## Install

```bash
cd backend
npm install
```

## Run

```bash
npm start
```

The API will be available at `http://localhost:4000/api` by default.

## Endpoints

- `GET /api/providers`
- `GET /api/providers/:id`
- `GET /api/profile`
- `GET /api/bookings`
- `POST /api/bookings`
- `GET /api/messages`
- `POST /api/messages`
- `POST /api/reviews`
