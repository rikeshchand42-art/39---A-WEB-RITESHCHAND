# Disaster Alert and Community Notification System — Sprint 1 (Authentication)

**Module:** ST5007CEM Web Development  
**Author:** Ritesh Chand (Coventry University ID: 17103675 | Student ID: 250299)  
**Repository:** https://github.com/rikeshchand42-art/39---A-WEB-RITESHCHAND

**Sprint 1 branch:** https://github.com/rikeshchand42-art/39---A-WEB-RITESHCHAND/tree/sprint-1

---

## Sprint 1

This sprint covers the backend setup, PostgreSQL connection, and user authentication. Users can register, log in, view or update their profile, and change their password. JWT tokens protect the profile routes.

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
│   │   └── Disaster Alert System - Sprint 1 (Authentication)/
│   │       ├── 1. Health & Info/
│   │       └── 2. Authentication & Profile/
│   ├── environments/
│   │   └── DisasterAlert Local (Sprint 1 - Auth).environment.yaml
│   └── globals/
│       └── workspace.globals.yaml
├── .gitignore
└── README.md
```

## Setup & Installation

You need Node.js and PostgreSQL installed. The app creates `disaster_alert_db` on first setup, so the PostgreSQL account must have permission to create a database.

```bash
cd backend
npm install
cp .env.example .env
# Update DB_PASSWORD and JWT_SECRET in .env if needed
npm run seed
npm run dev
```

In `backend/.env`, set `DB_PASSWORD` to your PostgreSQL password and set `JWT_SECRET` to a private value of at least 32 characters. Do not commit `.env`. Run `npm run seed`, then `npm run dev`, from the `backend/` folder. Leave the server running while you use the API. Use another terminal for the database helper commands.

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

1. Open the **Disaster Alert System - Sprint 1 (Authentication)** collection and select the **DisasterAlert Local (Sprint 1 - Auth)** environment. Its `baseUrl` is `http://localhost:8000`.
2. Start the API with `npm run dev` from `backend/` and wait for the startup message.
3. Send **Login Community User**. The request already has a JSON body. A successful login returns `200 OK` and saves the JWT as `userToken`.
4. Send the protected profile requests from the collection. They use `userToken` for authentication.
5. Run `npm run db:show` from `backend/` to view the user records.

To change the sample user's password, send **Change Password (Protected)** once. Its example changes `User@1234` to `NewPass@1234`. For another run, log in with the new password and update `currentPassword` in that request body to match. To restore the sample account password, run `npm run db:reset` followed by `npm run seed`; this drops and recreates the users table, so it deletes all user records.

### Troubleshooting

- **`Email and password are required` (400):** open the saved **Login Community User** request and confirm **Body → raw → JSON** is selected and contains the email/password. A newly created request tab has no body by default.
- **`Authentication required` (401):** first send the saved login request and confirm `200 OK`; then use the protected request from the imported collection so its `{{userToken}}` Bearer token is supplied.
- **`Route not found` (404):** verify the method and path. Change password is `PUT /api/auth/change-password`.
- **Database connection failure:** confirm PostgreSQL is running and the host, port, username, password, and database settings in `backend/.env` are correct. The configured PostgreSQL user must be allowed to create the database on first setup.

The Postman requests are for manual checks. Automated tests have not been added yet.
