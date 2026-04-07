# School Management SaaS

A scalable multi-tenant school management system built with React, Tailwind, Zustand, Express.js, and Supabase.

## Features

- Multi-tenant architecture with `school_id` isolation
- Supabase Auth + RBAC
- Role-based dashboards and route protection
- Fees and payments tracking
- Transport management with buses, routes, and driver logs
- AI-assisted timetable generator skeleton
- Communication system via SMS/event logging
- Modular frontend and backend structure

## Project Structure

- `backend/` - Express API server
- `frontend/` - Vite React application
- `supabase/schema.sql` - Supabase database schema and RLS policies

## Setup

### 1. Supabase

1. Create a Supabase project
2. Run the SQL in `supabase/schema.sql`
3. Configure RLS and policies using the provided SQL

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
# Update env variables
npm run dev
```

### 3. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Environment Variables

### Backend `.env`

- `SUPABASE_URL` — Supabase project URL
- `SUPABASE_SERVICE_KEY` — service role key
- `JWT_SECRET` — JWT secret for token validation
- `PORT` — backend port, default `4000`
- `SMS_PROVIDER_API_KEY` — provider API key for SMS
- `SMS_PROVIDER_SENDER` — sender name for SMS
- `TWILIO_ACCOUNT_SID` — Twilio account SID for SMS
- `TWILIO_API_KEY` — Twilio auth token for SMS
- `AT_USERNAME` — Africa's Talking username

### Frontend `.env`

- `VITE_SUPABASE_URL` — Supabase project URL
- `VITE_SUPABASE_ANON_KEY` — Supabase public anon key
- `VITE_API_BASE_URL` — backend API base URL

## API Routes

- `POST /api/auth/signup` — school onboarding request
- `POST /api/auth/login` — sign in
- `GET /api/auth/me` — authenticated user profile
- `GET /api/schools` — list schools (super admin)
- `POST /api/schools/approve/:schoolId` — approve a school
- `GET /api/users` — list school users
- `POST /api/users` — invite/create a school user
- `GET /api/payments` — list payments
- `POST /api/payments` — create a payment record
- `POST /api/payments/record` — record a payment
- `GET /api/transport/routes` — list transport routes
- `POST /api/transport/routes` — create a route
- `POST /api/transport/buses` — create a bus
- `POST /api/transport/assign` — assign a student to a bus route
- `POST /api/transport/logs` — log driver mileage/issues
- `GET /api/timetable` — fetch timetable
- `POST /api/timetable/generate` — generate timetable
- `POST /api/timetable/conflicts` — validate schedule conflicts
- `GET /api/classes` — fetch classes
- `POST /api/classes` — create a class
- `GET /api/subjects` — fetch subjects
- `POST /api/subjects` — create a subject
- `GET /api/messages` — list messages
- `POST /api/messages` — queue/send messages

## Notes

- Use Supabase Auth for sign-in/sign-up
- Session tokens are validated server-side for API access
- Data is scoped by `school_id` for multi-tenancy
