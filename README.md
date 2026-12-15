# ClaimCheck

ClaimCheck is a crop-market and crop-claim management project. The frontend includes landing, authentication, and market dashboard pages; the claims workflow supports role-aware claim submission and review.

## Sprint 4 features

- Registration and login with server-side validation, bcrypt password hashing, and HTTP-only JWT cookies.
- PostgreSQL-backed claims with create, list, detail, update, and delete endpoints.
- Role-based claim access: consumers manage their own claims; farmers can review all claims and update status; admins can review/update all claims and delete claims. Public registration supports only consumer and farmer roles.
- A claims page at `/claims`, linked from the authenticated dashboard.
- Market dashboard prices are illustrative frontend data, not live market data.

## Requirements

- Node.js (ES modules support)
- PostgreSQL running locally

## Configure and run

1. Create `backendB/.env` from `backendB/.env.example` and set database credentials and a long random `JWT_SECRET`.
2. Start the API:

   ```powershell
   cd backendB
   npm install
   npm run dev
   ```

   The API starts on `http://localhost:8000`, creates the configured database if needed, and initializes the users and claims tables.

3. In another terminal, start the frontend:

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

   Open the Vite URL printed in the terminal. Vite proxies `/api` requests to the backend.

## Main API routes

- `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
- `GET /api/claims`, `GET /api/claims/:id`, `POST /api/claims`, `PUT /api/claims/:id`, `DELETE /api/claims/:id`

All claim routes require authentication. A farmer account can approve or reject claims. Admin accounts must be provisioned by a trusted operator directly in the database; public registration cannot create them.

## Demo checklist

Show registration/login validation, create a consumer account, submit and edit a claim, and demonstrate that the claim remains after a backend restart. Then sign in as a farmer to show claim review and status changes. Keep the English-language recording under 5 minutes 59 seconds and share the Drive video with Editor access as required by the course.
