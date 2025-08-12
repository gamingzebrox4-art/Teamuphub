# TeamUpHub (MERN)

A premium MERN starter for creating/joining teams and a freelancing marketplace.

## Stack
- Backend: Node.js, Express, MongoDB/Mongoose, JWT in HttpOnly cookies, OTP via email/SMS, Google Sign-In (OAuth 2.0 via id_token)
- Frontend: React + Vite, TailwindCSS, Framer Motion, Lucide Icons, ShadCN-like UI components, Redux Toolkit slices, redux-persist

## Run locally

### Backend
1. `cd backend`
2. `cp .env.example .env` and fill values
3. `npm i`
4. `npm run seed` (optional)
5. `npm run dev`

### Frontend
1. `cd frontend`
2. `cp .env.example .env` and set `VITE_API_URL` and `VITE_GOOGLE_CLIENT_ID` (optional)
3. `npm i`
4. `npm run dev`

Open `http://localhost:5173`.

## Folder structure
- `backend/src` MVC: `models/`, `controllers/`, `routes/`, `middleware/`, `utils/`, `config/`, `uploads/`
- `frontend/src` React: `pages/`, `components/`, `slices/`, `store/`, `api/`, `hooks/`

## Notes
- JWTs are stored ONLY in HttpOnly cookies. Redux stores user metadata and flags.
- redux-persist whitelists `auth`, `profile`, `ui`. No sensitive tokens persisted.
- Teams/Projects use `createEntityAdapter` for normalized state and selectors.
- Bids implement an optimistic place-bid pattern with rollback.

## RTK Query variant
You can replace `createAsyncThunk` calls with an RTK Query `createApi` slice for auto caching and deduping. Example:

```js
// frontend/src/api/baseApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_URL, credentials: 'include' }),
  tagTypes: ['Team', 'Project', 'Bid', 'Me'],
  endpoints: (builder) => ({
    getTeams: builder.query({ query: () => '/teams', providesTags: ['Team'] }),
    createTeam: builder.mutation({ query: (body) => ({ url: '/teams', method: 'POST', body }), invalidatesTags: ['Team'] }),
  })
})
```

Pros: caching, auto-refetch, hooks. Cons: learning curve, slightly different approach than component-driven dispatching.