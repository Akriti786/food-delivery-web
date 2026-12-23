# AkrGo food delivery

The project has four separate web portals backed by one API:

- `customer` — browse restaurants, order, and manage customer accounts.
- `restaurant` — create a restaurant account and manage its menu and orders.
- `delivery` — create a delivery-partner account and manage deliveries.
- `admin` — review restaurants and manage the platform.
- `backend` — Express API and MongoDB data.

## Run locally

Start MongoDB, then configure and start the backend:

```powershell
cd backend
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm install
npm start
```

Set a unique, long `JWT_SECRET` in `backend/.env` before using the app. If
`.env` already exists, preserve it and add only missing settings. Keep that
file private. Start each portal in a separate terminal with `npm install` and
`npm run dev` from its directory.

Create the first admin account from the backend terminal:

```powershell
cd backend
npm run admin:create
```

The command prompts for the name and email, then requests a password without
displaying it. It only runs when no admin account exists.

## Accounts

Customers register and sign in through the customer portal. Restaurant and
delivery users register through their respective portals; restaurant signups
include business details and remain hidden until an admin approves them, while
delivery signups include vehicle details. Each portal only accepts logins for
its own role.

Admin accounts cannot self-register. The first admin is provisioned through
the backend command above; signed-in admins can create additional admins from
the admin dashboard.
