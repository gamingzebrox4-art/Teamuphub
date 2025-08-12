# TeamUpHub (MERN)

Premium MERN app for teaming up and freelancing.

## Setup

1. Backend
   - Copy `backend/.env.example` to `backend/.env` and set values
   - Start MongoDB locally
   - Install deps and run:
     ```bash
     cd backend
     npm i
     npm run dev
     ```
   - Seed sample data:
     ```bash
     npm run seed
     ```

2. Frontend
   - Copy `frontend/.env.example` to `frontend/.env`
   - Install deps and run:
     ```bash
     cd frontend
     npm i
     npm run dev
     ```

## Slices Overview
- `authSlice`: OTP, login, Google, me
- `profileSlice`: load/update profile
- `teamsSlice`: normalized teams, roles, optimistic apply
- `projectsSlice`: normalized projects
- `bidsSlice`: optimistic bid
- `uiSlice`: modal/toast/theme flags

JWT lives in HttpOnly cookie only; Redux stores user metadata/flags.