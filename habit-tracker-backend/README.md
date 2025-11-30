# Habit Tracker Backend (Complete)

This is a ready-to-run Node.js + TypeScript backend for the Habit Tracker application.

## Quick start

1. Copy `.env.example` to `.env` and fill values.
2. Install dependencies: `npm install`
3. Run dev server: `npm run dev`
4. The server will run on `http://localhost:4000`

## Notes
- MongoDB required (local or Atlas)
- Endpoints:
  - POST /api/auth/register
  - POST /api/auth/login
  - GET /api/habits
  - POST /api/habits
  - GET /api/habits/:id
  - PUT /api/habits/:id
  - DELETE /api/habits/:id
  - POST /api/entries/:habitId/entries
  - GET /api/entries/:habitId/entries?start=&end=
  - GET /api/stats/heatmap?start=&end=
  - GET /api/users/me
  - GET /api/users/export?start=&end=
