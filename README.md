# Disaster Alert and Community Notification System — Sprint 1 (Authentication)

**Module:** ST5007CEM Web Development  
**Author:** Ritesh Chand (Coventry University ID: 17103675 | Student ID: 250299)  
**Repository:** https://github.com/rikeshchand42-art/39---A-WEB-RITESHCHAND

---

## Sprint 1 Scope

Sprint 1 establishes the backend folder structure, PostgreSQL database connection, `users` table schema, and complete JWT-based user authentication & profile management API.

## Folder Structure

```text
39---A-WEB-RITESHCHAND/
├── 0.0-Notes/
│   └── Notes.md
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── config/
│       │   ├── db.js
│       │   └── initdb.js
│       ├── controllers/
│       │   └── authController.js
│       ├── middleware/
│       │   ├── authMiddleware.js
│       │   ├── errorHandler.js
│       │   ├── logger.js
│       │   └── notFound.js
│       ├── models/
│       │   └── userModel.js
│       ├── routes/
│       │   └── authRoute.js
│       ├── scripts/
│       │   ├── resetUsers.js
│       │   ├── seedUsers.js
│       │   └── showUsers.js
│       └── utils/
│           ├── AppError.js
│           ├── token.js
│           └── validator.js
├── postman/
│   ├── collections/
│   │   └── DisasterAlert_Sprint1_Auth.postman_collection.json
│   └── environments/
│       └── DisasterAlert_Local.postman_environment.json
├── .gitignore
└── README.md
```

## Setup & Installation

```bash
cd backend
npm install
cp .env.example .env
# Update DB_PASSWORD and JWT_SECRET in .env if needed
npm run seed
npm run dev
```

Helper scripts inside `backend/`:
- `npm run seed` — Ensures `disaster_alert_db` and `users` table exist, and seeds sample admin and citizen accounts
- `npm run db:show` — Displays all records in the `users` table
- `npm run db:reset` — Drops the `users` table so it can be recreated cleanly

## Sprint 1 API Endpoints

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/` | Public | API welcome response |
| `GET` | `/api/health` | Public | Server health check |
| `GET` | `/api/about` | Public | Project & sprint info |
| `POST` | `/api/auth/register` | Public | Register a new community user |
| `POST` | `/api/auth/login` | Public | Log in and receive JWT cookie + token |
| `POST` | `/api/auth/logout` | Public | Clear authentication cookie |
| `GET` | `/api/auth/me` | Protected | Get logged-in user's profile |
| `PUT` | `/api/auth/me` | Protected | Update logged-in user's name, phone, location |
| `PUT` | `/api/auth/change-password` | Protected | Change logged-in user's password |

## Testing with Postman

1. Import `postman/collections/DisasterAlert_Sprint1_Auth.postman_collection.json` and `postman/environments/DisasterAlert_Local.postman_environment.json` into Postman.
2. Start the server (`npm run dev` inside `backend/`).
3. Test **Register New User**, **Login Community User** (`ritesh@disasteralert.com` / `User@1234`), **Get My Profile**, **Update My Profile**, **Change Password**, and **Logout**.
4. Run `npm run db:show` inside `backend/` to verify the user changes in PostgreSQL.
