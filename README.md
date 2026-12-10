# Expense Tracker (MERN)

A beginner-friendly full-stack expense tracker built with MongoDB, Express, React and Node.js.

## Features
- Register and login with JWT authentication
- Add, view and delete income/expense transactions
- Dashboard totals: income, expenses and balance
- Each user sees only their own transactions

## Run locally
1. Install Node.js and MongoDB (or create a MongoDB Atlas database).
2. In `server`, copy `.env.example` to `.env` and fill in `MONGO_URI` and `JWT_SECRET`.
3. In one terminal:
   ```bash
   cd server
   npm install
   npm run dev
   ```
4. In another terminal:
   ```bash
   cd client
   npm install
   npm run dev
   ```
5. Open the Vite URL shown in the terminal (usually http://localhost:5173).

The backend runs on http://localhost:5000. No payment service or third-party API is required.


## Backend folder structure

```text
server/
  src/
    config/        # MongoDB connection
    controllers/   # Request handling and application logic
    middleware/    # JWT authentication check
    models/        # Mongoose database schemas
    routes/        # API endpoint definitions
    utils/         # Small reusable helper (JWT creation)
    app.js         # Express app and route mounting
  server.js        # Starts database connection and server
  .env             # Your private environment variables
```

Authentication endpoints:
- `POST /api/auth/register`
- `POST /api/auth/login`

Protected endpoints require this header:
`Authorization: Bearer YOUR_JWT_TOKEN`

The backend stores a bcrypt password hash, never the plain-text password. The login route checks the password and returns a JWT. The authentication middleware verifies that JWT before protected transaction/order routes run.


## Frontend folder structure

```text
client/
  src/
    components/   # Reusable UI pieces (forms, navbar, lists, cards)
    context/      # Shared login state and logout
    pages/        # Login, Register and main application screens
    services/     # Centralized API request helper
    App.jsx       # React Router route definitions
    main.jsx      # React entry point and providers
    style.css     # Application styles
```

Install the frontend dependencies with `npm install` inside `client`.
Start the frontend with `npm run dev`.
Create a production build with `npm run build`.

The frontend uses React Router for navigation and a small React Context for authentication state. API requests are centralized in `src/services/api.js`.
