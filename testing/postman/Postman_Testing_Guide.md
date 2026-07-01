# IT6037 Postman Testing Guide

This folder contains the Postman evidence kit for the IT6037 Educational Reference Materials API.

## Files

- `IT6037_API.postman_collection.json`
- `IT6037_Local.postman_environment.json`
- `Postman_Testing_Guide.md`

## Before Testing

From the project root, start MongoDB if it is not already running, then seed and run the backend:

```powershell
cd backend
npm run seed
npm run dev
```

Use these seeded users:

```text
student@example.com / Password123
tutor@example.com / Password123
admin@example.com / Password123
```

## Import Steps

1. Open Postman.
2. Click `Import`.
3. Import `testing/postman/IT6037_API.postman_collection.json`.
4. Import `testing/postman/IT6037_Local.postman_environment.json`.
5. Select the `IT6037 Local` environment in the top-right environment selector.
6. Confirm `baseUrl` is set to:

```text
http://localhost:5000/api
```

## Run Order

Run the collection folders in this order. This matters because tokens and IDs are stored from earlier requests.

1. `Health`
2. `Authentication`
3. `Categories`
4. `Article Types`
5. `Articles - Read`
6. `Articles - Permissions`
7. `Admin User Management`

The collection stores these variables automatically:

- `studentToken`
- `tutorToken`
- `adminToken`
- `articleId`
- `technologyCategoryId`
- `articleTypeId`
- `createdArticleId`
- `createdUserId`

`articleTypeId` is a helper variable used by create-article tests.

## Expected Results

| Folder | Request | Expected |
| --- | --- | --- |
| Health | GET Health | 200 |
| Authentication | Login Student | 200 and stores `studentToken` |
| Authentication | Login Tutor | 200 and stores `tutorToken` |
| Authentication | Login Admin | 200 and stores `adminToken` |
| Authentication | Student Profile | 200 |
| Categories | Get Categories | 200 |
| Categories | Store Technology Category ID from Response | 200 and stores `technologyCategoryId` |
| Article Types | Get Article Types | 200 and stores `articleTypeId` |
| Articles - Read | Get All Articles | 200 and stores `articleId` |
| Articles - Read | Search Articles by Title q=java | 200 |
| Articles - Read | Browse Technology Category | 200 |
| Articles - Read | Get Article By ID | 200 |
| Articles - Permissions | Student Create Article Should Fail 403 | 403 |
| Articles - Permissions | Tutor Create Article Should Pass 201 | 201 and stores `createdArticleId` |
| Articles - Permissions | Tutor Delete Article Should Fail 403 | 403 |
| Articles - Permissions | Admin Delete Tutor Created Article Should Pass 200 | 200 |
| Admin User Management | Admin Create User Should Pass 201 | 201 and stores `createdUserId` |
| Admin User Management | Student Create User Should Fail 403 | 403 |
| Admin User Management | Admin Delete Created User Should Pass 200 | 200 |

## Screenshot Evidence To Capture

Capture screenshots for:

1. Backend terminal showing MongoDB connected and server running.
2. Seed script successful.
3. Postman collection imported with `IT6037 Local` selected.
4. Successful student login with token stored.
5. Successful student profile request.
6. Get all articles returning data.
7. Search `q=java` returning results.
8. Browse Technology category returning results.
9. Student create article returning `403`.
10. Tutor create article returning `201`.
11. Tutor delete article returning `403`.
12. Admin delete tutor-created article returning `200`.
13. Admin create user returning `201`.
14. Student create user returning `403`.
15. Admin delete created user returning `200`.

## Troubleshooting

- If login fails with `JWT_SECRET is not defined`, check `backend/.env` and restart the backend.
- If a request returns `401`, rerun the three login requests to refresh tokens.
- If create-article tests fail because an ID is missing, rerun `Categories`, `Article Types`, and `Articles - Read`.
- If `Admin Create User Should Pass 201` returns `409`, run `Admin Delete Created User Should Pass 200` if `createdUserId` exists, or reseed the database.
- If port `5000` is busy, stop the process using the port or change `PORT` in `backend/.env` and update `baseUrl`.
