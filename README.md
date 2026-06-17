# Vehicle Data Backend

Express/MySQL API for the Vehicle Data web app.

## Setup

1. Create a MySQL database:

```sql
CREATE DATABASE vehicle_data CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Copy `.env.example` to `.env` and update database credentials/secrets.

3. Install dependencies and prepare the database:

```bash
npm install
npm run db:setup
npm run dev
```

The seed creates only one account:

- Username: `crisant`
- Password: `M@njula1105`
- Role: `Master Admin`

No sample users, vehicles, reports, or dashboard data are inserted.

