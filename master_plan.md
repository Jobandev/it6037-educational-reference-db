# IT6037 PROJECT MASTER FILE

**Project:** Educational Reference Materials Database Application
**Target:** 100% rubric coverage
**Stack:** MERN - MongoDB, Express.js, React, Node.js
**Role for ChatGPT:** Senior Backend Engineer / Technical Lead
**Purpose:** This file is the single source of truth for planning, coding, documentation, testing, screenshots, and submission.

---

# 1. PROJECT SCENARIO

The client is a working group that develops digital resources for school students.

The client needs a database and single-page web application to store reference materials for students in three subjects:

* Art
* Mathematics
* Technology

Each subject can contain articles about:

* Biographies of important people
* Major objects
* Events
* Concepts
* Algorithms
* Theorems
* Programming languages
* Other educational resources

The application must allow different users to access different features depending on their role.

---

# 2. USER ROLES

## 2.1 Student

Students can:

* Browse articles by category
* Search articles by keyword in the title
* View article details

Students cannot:

* Add articles
* Edit articles
* Delete articles

## 2.2 Tutor

Tutors can:

* Browse articles by category
* Search articles by title keyword
* View article details
* Add articles
* Modify articles

Tutors cannot:

* Delete articles
* Manage users

## 2.3 Administrator

Administrators can:

* Browse articles
* Search articles
* View article details
* Add articles
* Modify articles
* Delete articles
* Manage user accounts

---

# 3. PROJECT GOAL

Build a secure database-driven SPA that supports:

* Authentication
* Role-based authorisation
* Article browsing
* Article searching
* Article creation
* Article editing
* Article deletion
* Clean database design
* Proper testing
* Strong documentation
* GitHub collaboration evidence
* Tutor/client feedback evidence

The goal is not only to pass the assessment. The goal is to build a clean, professional, portfolio-quality application.

---

# 4. SENIOR BACKEND ENGINEER RULES

When ChatGPT helps with this project, it must act as a senior backend engineer.

Rules:

* Do not create messy assignment-only code.
* Do not create one giant file.
* Do not skip validation.
* Do not skip error handling.
* Do not hard-code secrets.
* Do not expose passwords.
* Do not trust frontend permissions only.
* Always enforce role permissions on the backend.
* Keep controllers clean.
* Keep route files simple.
* Use middleware properly.
* Use reusable utilities.
* Keep naming consistent.
* Prefer maintainability over shortcuts.
* Update this master file when important decisions or tasks change.

---

# 5. ASSESSMENT TASK MAPPING

## Task 1: Team Organisation

Handled by group mate.

Still collect evidence of:

* Team contract
* Collaboration tools
* Kanban board
* Stand-up snapshots
* Team process evaluations

## Task 2: Reflective Journal

Individual submission.

Must include:

* Summary of personal contributions
* Two design commentaries
* Two implementation commentaries
* One code review reflection
* One testing commentary
* Teamwork reflection
* Development process reflection

## Task 3: Requirements Analysis and Planning

Must include:

* Problem statement
* Solution statement
* Functional requirements
* Non-functional requirements
* Iteration plan
* Timeline
* Kanban board evidence
* Roles and task assignments
* Client/tutor feedback

## Task 4: Solution Design

Must include:

* Architecture
* Database design
* User access design
* UX design
* Required queries
* Technology justification
* Tutor approval evidence

## Task 5: Implementation and Testing

Must include:

* Final database application code
* GitHub version control evidence
* Testing document
* Functional testing
* Security testing
* UX testing
* Bug records
* Fix records
* Tutor/client approval for iterations

## Task 6: Peer Evaluation and Final Reflection

Must include:

* Peer evaluation forms
* Self-evaluation form
* Final reflective journal

---

# 6. DEVELOPMENT ITERATIONS

## Iteration 1: System Design Document

Deliverables:

* Architecture design
* Database model
* User access design
* UX design
* Query list
* Technology justification
* Tutor/client feedback

## Iteration 2: Database Development

Deliverables:

* MongoDB database
* Mongoose schemas
* Seed data from sample file
* Database test evidence
* GitHub commits

## Iteration 3: Database Queries

Deliverables:

* Browse by category query
* Search by title query
* Create article query
* Update article query
* Delete article query
* Functional tests
* Bug records

## Iteration 4: Web Application Implementation

Deliverables:

* React SPA
* Backend API integration
* Authentication flow
* Role-based UI controls
* End-to-end testing
* Final tutor/client approval
* Final zipped code

---

# 7. TECHNOLOGY STACK

## Frontend

* React
* React Router
* Axios
* CSS

## Backend

* Node.js
* Express.js
* Mongoose

## Database

* MongoDB

## Authentication

* JWT
* bcrypt

## Security

* helmet
* cors
* dotenv
* express-validator

## Testing

* Postman
* Browser manual testing
* Role-based permission testing

## Version Control

* GitHub

---

# 8. TECHNOLOGY JUSTIFICATION

## Why MongoDB?

MongoDB is selected because the sample dataset contains different article types with different fields.

Examples:

* Biography records need born, died, nationality, knownFor, notableWork.
* Painting records need year, medium, dimensions, location.
* Technology records need designedBy and developer.
* Algorithm or concept records may only need title, category, type, and about.

A relational table would require many empty nullable columns. MongoDB allows a clean document structure with common fields and flexible metadata.

## Why Express.js?

Express.js is lightweight and suitable for building REST APIs quickly. It supports routing, middleware, validation, authentication, and integration with MongoDB.

## Why React?

React is suitable for building a single-page application. It allows reusable components and dynamic UI changes based on user role.

## Why JWT?

JWT supports stateless authentication. The backend can verify the token for protected routes without storing sessions.

## Why bcrypt?

bcrypt securely hashes passwords before storing them in the database.

---

# 9. HIGH-LEVEL ARCHITECTURE

React SPA

↓

Axios HTTP requests

↓

Express REST API

↓

Authentication middleware

↓

Role-based authorization middleware

↓

Controller

↓

Service layer

↓

Mongoose model

↓

MongoDB database

---

# 10. FOLDER STRUCTURE

## Root

```text
IT6037_Project/
│
├── MASTER_PLAN.md
├── backend/
├── frontend/
├── docs/
├── testing/
├── screenshots/
└── submission/
```

## Backend

```text
backend/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── articleController.js
│   │   ├── categoryController.js
│   │   └── articleTypeController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── roleMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── validateMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Article.js
│   │   ├── Category.js
│   │   └── ArticleType.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── articleRoutes.js
│   │   ├── categoryRoutes.js
│   │   └── articleTypeRoutes.js
│   │
│   ├── services/
│   │   ├── authService.js
│   │   ├── articleService.js
│   │   ├── categoryService.js
│   │   └── articleTypeService.js
│   │
│   ├── validators/
│   │   ├── authValidators.js
│   │   └── articleValidators.js
│   │
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── apiResponse.js
│   │
│   ├── seed/
│   │   └── seedDatabase.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── .env.example
├── package.json
└── README.md
```

## Frontend

```text
frontend/
│
├── src/
│   ├── api/
│   │   └── axios.js
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ArticleCard.jsx
│   │   ├── ArticleForm.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── RoleGuard.jsx
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── CategoryBrowse.jsx
│   │   ├── SearchResults.jsx
│   │   ├── ArticleDetails.jsx
│   │   ├── AddArticle.jsx
│   │   └── EditArticle.jsx
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── README.md
```

---

# 11. DATABASE DESIGN

## Collections

* users
* categories
* articleTypes
* articles

---

# 12. USER MODEL

```js
{
  name: String,
  email: String,
  password: String,
  role: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Fields

| Field     | Type   | Required | Notes                 |
| --------- | ------ | -------- | --------------------- |
| name      | String | Yes      | User full name        |
| email     | String | Yes      | Unique login email    |
| password  | String | Yes      | Hashed using bcrypt   |
| role      | String | Yes      | student, tutor, admin |
| createdAt | Date   | Auto     | Created by timestamps |
| updatedAt | Date   | Auto     | Created by timestamps |

## Rules

* Email must be unique.
* Password must never be returned in API response.
* Role must be one of student, tutor, admin.
* Default role can be student.

---

# 13. CATEGORY MODEL

```js
{
  name: String,
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Seed categories

* Art
* Mathematics
* Technology

---

# 14. ARTICLE TYPE MODEL

```js
{
  name: String,
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Possible article types

* Biography
* Painting
* Theorem
* Algorithm
* Programming Language
* Concept
* Event
* Object

---

# 15. ARTICLE MODEL

```js
{
  title: String,
  about: String,
  category: ObjectId,
  type: ObjectId,
  metadata: Object,
  createdBy: ObjectId,
  updatedBy: ObjectId,
  createdAt: Date,
  updatedAt: Date
}
```

## Fields

| Field     | Type     | Required | Notes                  |
| --------- | -------- | -------- | ---------------------- |
| title     | String   | Yes      | Article name/title     |
| about     | String   | Yes      | Main content           |
| category  | ObjectId | Yes      | References Category    |
| type      | ObjectId | Yes      | References ArticleType |
| metadata  | Object   | No       | Flexible fields        |
| createdBy | ObjectId | No       | References User        |
| updatedBy | ObjectId | No       | References User        |

---

# 16. ARTICLE METADATA EXAMPLES

## Biography

```json
{
  "born": "1840",
  "died": "1926",
  "nationality": "French",
  "knownFor": "Painter",
  "notableWork": "Water Lilies"
}
```

## Painting

```json
{
  "year": "1503-1506",
  "medium": "Oil on poplar panel",
  "dimensions": "77 cm x 53 cm",
  "location": "Louvre Museum"
}
```

## Technology

```json
{
  "designedBy": "James Gosling",
  "developer": "Sun Microsystems"
}
```

---

# 17. DATABASE RELATIONSHIPS

```text
Category 1 --- many Articles

ArticleType 1 --- many Articles

User 1 --- many Articles created

User 1 --- many Articles updated
```

---

# 18. INDEXING STRATEGY

Use indexes for:

* email in User
* title in Article
* category in Article
* type in Article

Reason:

* email lookup is needed during login
* title search is a client requirement
* category browsing is a client requirement
* type filtering may be useful later

---

# 19. API RESPONSE STANDARD

## Success response

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

## Error response

```json
{
  "success": false,
  "message": "Error message",
  "errors": []
}
```

---

# 20. HTTP STATUS CODES

| Code | Meaning      | Usage                 |
| ---- | ------------ | --------------------- |
| 200  | OK           | Successful GET, PUT   |
| 201  | Created      | Successful POST       |
| 400  | Bad Request  | Validation error      |
| 401  | Unauthorized | Missing/invalid token |
| 403  | Forbidden    | Wrong role            |
| 404  | Not Found    | Resource missing      |
| 500  | Server Error | Unexpected error      |

---

# 21. AUTHENTICATION API

## Admin User Management

Public signup is intentionally disabled. Administrators create user accounts so roles are controlled securely.

## Create user

```text
POST /api/users
```

Access:

* Admin only

Request:

```json
{
  "name": "Student User",
  "email": "student@example.com",
  "password": "Password123",
  "role": "student"
}
```

Response:

```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "user": {
      "_id": "...",
      "name": "Student User",
      "email": "student@example.com",
      "role": "student"
    }
  }
}
```

## Get users

```text
GET /api/users
```

Access:

* Admin only

## Delete user

```text
DELETE /api/users/:id
```

Access:

* Admin only

Safeguards:

* Admin cannot delete their own logged-in account.
* The last admin account cannot be deleted.

## Login

```text
POST /api/auth/login
```

Request:

```json
{
  "email": "student@example.com",
  "password": "Password123"
}
```

Response:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "...",
      "name": "Student User",
      "email": "student@example.com",
      "role": "student"
    },
    "token": "jwt-token"
  }
}
```

## Profile

```text
GET /api/auth/profile
```

Header:

```text
Authorization: Bearer token
```

---

# 22. ARTICLE API

## Get all articles

```text
GET /api/articles
```

Access:

* Student
* Tutor
* Admin

## Get article by ID

```text
GET /api/articles/:id
```

Access:

* Student
* Tutor
* Admin

## Search articles by title

```text
GET /api/articles/search?q=java
```

Access:

* Student
* Tutor
* Admin

## Browse by category

```text
GET /api/articles/category/:categoryId
```

Access:

* Student
* Tutor
* Admin

## Create article

```text
POST /api/articles
```

Access:

* Tutor
* Admin

## Update article

```text
PUT /api/articles/:id
```

Access:

* Tutor
* Admin

## Delete article

```text
DELETE /api/articles/:id
```

Access:

* Admin only

---

# 23. CATEGORY API

## Get all categories

```text
GET /api/categories
```

Access:

* Student
* Tutor
* Admin

---

# 24. ARTICLE TYPE API

## Get all article types

```text
GET /api/types
```

Access:

* Tutor
* Admin

Reason:

Article types are mainly needed when creating or editing articles.

---

# 25. ROLE-BASED ACCESS MATRIX

| Feature              | Student | Tutor | Admin |
| -------------------- | ------: | ----: | ----: |
| Login                |     Yes |   Yes |   Yes |
| View all articles    |     Yes |   Yes |   Yes |
| Browse by category   |     Yes |   Yes |   Yes |
| Search by title      |     Yes |   Yes |   Yes |
| View article details |     Yes |   Yes |   Yes |
| Add article          |      No |   Yes |   Yes |
| Edit article         |      No |   Yes |   Yes |
| Delete article       |      No |    No |   Yes |
| Manage users         |      No |    No |   Yes |

---

# 26. BACKEND ROUTE PROTECTION

Routes must be protected like this:

```js
router.post(
  "/",
  authMiddleware,
  roleMiddleware("tutor", "admin"),
  createArticle
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("tutor", "admin"),
  updateArticle
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteArticle
);
```

---

# 27. VALIDATION RULES

## Admin user creation validation

* name is required
* email is required
* email must be valid
* password is required
* password minimum 8 characters
* role must be student, tutor, or admin

## Login validation

* email is required
* password is required

## Article validation

* title is required
* title minimum 2 characters
* title maximum 150 characters
* about is required
* category is required
* type is required
* metadata must be an object if provided

---

# 28. SECURITY CHECKLIST

* Passwords hashed with bcrypt
* JWT secret stored in `.env`
* MongoDB URI stored in `.env`
* Password excluded from responses
* Protected routes require token
* Role-based routes verify permissions on backend
* Helmet enabled
* CORS configured
* Input validation enabled
* Error handler does not expose stack trace in production
* `.env` ignored by Git
* `.env.example` included

---

# 29. ENVIRONMENT VARIABLES

`.env`

```text
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/it6037_reference_db
JWT_SECRET=replace_this_with_a_secure_secret
JWT_EXPIRES_IN=1d
NODE_ENV=development
```

`.env.example`

```text
PORT=5000
MONGO_URI=
JWT_SECRET=
JWT_EXPIRES_IN=1d
NODE_ENV=development
```

---

# 30. BACKEND INSTALL COMMANDS

```bash
cd backend
npm init -y
npm install express mongoose dotenv cors helmet bcryptjs jsonwebtoken express-validator
npm install --save-dev nodemon
```

Add scripts:

```json
{
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js",
    "seed": "node src/seed/seedDatabase.js"
  }
}
```

---

# 31. FRONTEND INSTALL COMMANDS

```bash
npm create vite@latest frontend
cd frontend
npm install
npm install axios react-router-dom
npm run dev
```

---

# 32. BACKEND DEVELOPMENT ORDER

1. Create backend folder
2. Run npm init
3. Install dependencies
4. Create src folder structure
5. Create server.js
6. Create app.js
7. Create db.js
8. Create .env
9. Test server running
10. Connect MongoDB
11. Create User model
12. Create Category model
13. Create ArticleType model
14. Create Article model
15. Create auth utilities
16. Create auth middleware
17. Create role middleware
18. Create auth routes
19. Create article routes
20. Create category routes
21. Create article type routes
22. Create seed script
23. Test with Postman
24. Fix errors
25. Commit to GitHub

---

# 33. FRONTEND DEVELOPMENT ORDER

1. Create Vite React frontend
2. Set up React Router
3. Create Axios instance
4. Create AuthContext
5. Create Login page
6. Create Dashboard page
7. Create Navbar
8. Create ArticleCard component
9. Create ArticleDetails page
10. Create SearchResults page
11. Create CategoryBrowse page
12. Create AddArticle page
13. Create EditArticle page
14. Hide UI buttons based on role
15. Connect frontend to backend
16. Test user flows

---

# 34. UI VIEWS

## Login Page

Purpose:

* User logs in using email and password.

## Dashboard

Purpose:

* Show article list
* Show category navigation
* Show search bar

## Category Browse Page

Purpose:

* Display articles filtered by category

## Search Results Page

Purpose:

* Display articles matching title keyword

## Article Details Page

Purpose:

* Show title, category, type, about, metadata

## Add Article Page

Purpose:

* Tutor/Admin creates new article

## Edit Article Page

Purpose:

* Tutor/Admin modifies article

## Admin Delete Control

Purpose:

* Admin can delete article

---

# 35. UX PRINCIPLES

The interface should be:

* Simple
* Consistent
* Easy to navigate
* Clear for students
* Role-aware
* Accessible
* Responsive
* Low cognitive load

UX decisions:

* Students see only browse and search controls.
* Tutors see add/edit buttons.
* Admins see add/edit/delete buttons.
* Search bar is visible on dashboard.
* Categories are clearly visible.
* Forms use labels and validation messages.

---

# 36. TESTING STRATEGY

Testing must cover:

* Authentication
* Authorization
* Article browsing
* Article searching
* Article creation
* Article editing
* Article deletion
* Invalid input
* Wrong role access
* Missing token access
* Frontend user flow
* UX checks

---

# 37. POSTMAN TEST CASES

## Auth tests

| Test ID | Test                         | Expected         |
| ------- | ---------------------------- | ---------------- |
| AUTH-01 | Login valid user             | 200 OK + token   |
| AUTH-02 | Login wrong password         | 401 Unauthorized |
| AUTH-03 | Access profile with token    | 200 OK           |
| AUTH-04 | Access profile without token | 401 Unauthorized |
| AUTH-05 | Admin creates student user   | 201 Created      |
| AUTH-06 | Student creates user         | 403 Forbidden    |
| AUTH-07 | Admin gets users             | 200 OK           |
| AUTH-08 | Admin deletes user           | 200 OK           |

## Article tests

| Test ID | Test                    | Expected        |
| ------- | ----------------------- | --------------- |
| ART-01  | Get all articles        | 200 OK          |
| ART-02  | Get article by ID       | 200 OK          |
| ART-03  | Browse by category      | 200 OK          |
| ART-04  | Search by title         | 200 OK          |
| ART-05  | Tutor creates article   | 201 Created     |
| ART-06  | Tutor updates article   | 200 OK          |
| ART-07  | Tutor deletes article   | 403 Forbidden   |
| ART-08  | Admin deletes article   | 200 OK          |
| ART-09  | Student creates article | 403 Forbidden   |
| ART-10  | Create invalid article  | 400 Bad Request |

---

# 38. TESTING DOCUMENT STRUCTURE

Create:

```text
testing/Testing_Document.md
```

Sections:

1. Introduction
2. Testing Scope
3. Test Environment
4. Test Data
5. Functional Test Cases
6. Role-Based Access Tests
7. Security Tests
8. UX Tests
9. Bugs Found
10. Fixes Applied
11. Test Summary
12. Screenshots

---

# 39. BUG RECORD TEMPLATE

```text
Bug ID:
Date:
Tester:
Feature:
Steps to reproduce:
Expected result:
Actual result:
Severity:
Fix applied:
Retest result:
Screenshot:
```

---

# 40. SCREENSHOT CHECKLIST

## Backend screenshots

* Server running
* MongoDB connected
* Seed script successful
* Postman login successful
* Postman get articles
* Postman search articles
* Postman browse by category
* Postman tutor create article
* Postman tutor edit article
* Postman tutor delete forbidden
* Postman admin delete successful
* Postman student create forbidden

## Frontend screenshots

* Login page
* Student dashboard
* Student category browse
* Student search result
* Student article detail
* Tutor dashboard with add/edit controls
* Tutor add article form
* Tutor edit article form
* Admin dashboard with delete control
* Delete confirmation
* Admin user management page
* Admin create/delete user account

## GitHub screenshots

* Repository files
* Commit history
* Branches
* Pull request
* Code review comment
* Merged PR

## Planning screenshots

* Kanban board early stage
* Kanban board middle stage
* Kanban board final stage
* Tutor/client feedback
* Updated planning document

---

# 41. GIT WORKFLOW

Branches:

```text
main
develop
feature/backend-setup
feature/auth
feature/articles
feature/search
feature/frontend
feature/testing
```

Rules:

* Do not commit directly to main.
* Create feature branch.
* Commit meaningful changes.
* Push branch.
* Open pull request.
* Request review.
* Fix review comments.
* Merge to develop/main.

Commit message examples:

```text
feat: add user authentication
feat: create article model
feat: add role-based authorization
fix: prevent tutor from deleting articles
docs: add testing document
test: add postman evidence
```

---

# 42. README STRUCTURE

Create:

```text
README.md
```

Sections:

1. Project overview
2. Features
3. User roles
4. Technology stack
5. Folder structure
6. Installation
7. Environment variables
8. Running backend
9. Running frontend
10. Seeding database
11. API endpoints
12. Test users
13. Screenshots
14. Team members
15. GitHub workflow

---

# 43. TEST USERS

Seed these users:

```text
Student
Email: student@example.com
Password: Password123

Tutor
Email: tutor@example.com
Password: Password123

Admin
Email: admin@example.com
Password: Password123
```

---

# 44. SAMPLE DATA STRATEGY

The sample spreadsheet will be transformed into MongoDB article documents.

Common fields:

* title
* category
* type
* about

Optional fields go inside metadata.

This avoids a bad database design with many empty fields.

---

# 45. SAMPLE ARTICLE DOCUMENT

```json
{
  "title": "Mona Lisa",
  "about": "A famous painting by Leonardo da Vinci.",
  "category": "Art",
  "type": "Painting",
  "metadata": {
    "year": "1503-1506",
    "medium": "Oil on poplar panel",
    "dimensions": "77 cm x 53 cm",
    "location": "Louvre Museum"
  }
}
```

---

# 46. REQUIREMENTS DOCUMENT STRUCTURE

Create:

```text
docs/Requirements_And_Planning.md
```

Sections:

1. Introduction
2. Problem Statement
3. Solution Statement
4. Stakeholders
5. Functional Requirements
6. Non-Functional Requirements
7. User Roles
8. User Stories
9. Iteration Plan
10. Timeline
11. Kanban Evidence
12. Client/Tutor Feedback
13. Changes Made After Feedback

---

# 47. SYSTEM DESIGN DOCUMENT STRUCTURE

Create:

```text
docs/System_Design.md
```

Sections:

1. Introduction
2. Architecture
3. Technology Selection
4. Database Design
5. Entity/Collection Descriptions
6. Relationships
7. Query List
8. User Access Design
9. Security Design
10. UX Design
11. Wireframes/Page List
12. Design Decisions
13. Tutor/Client Approval

---

# 48. DESIGN COMMENTARY IDEAS

Use these in individual journal.

## Design Commentary 1: MongoDB flexible metadata

Question:

How should different article types be stored?

Alternatives:

* One large SQL-style table
* Separate collection for each article type
* MongoDB article collection with flexible metadata

Decision:

Use common article fields plus metadata object.

Rationale:

Avoids empty fields, supports future types, fits sample data.

Personal contribution:

I proposed separating common article fields from type-specific metadata.

## Design Commentary 2: Role-Based Access Control

Question:

How should student, tutor, and admin permissions be enforced?

Alternatives:

* Frontend-only hiding buttons
* Separate apps for each role
* Backend RBAC middleware

Decision:

Use JWT authentication and backend role middleware.

Rationale:

Secure, maintainable, matches client requirements.

Personal contribution:

I helped define the access matrix and route protection rules.

---

# 49. IMPLEMENTATION COMMENTARY IDEAS

## Implementation Commentary 1: Authentication

Feature:

Login and JWT authentication.

Explain:

* User submits email/password
* Backend finds user
* bcrypt compares password
* JWT created
* Token used for protected routes

Code evidence:

* authController
* authService
* User model
* generateToken utility

## Implementation Commentary 2: Article CRUD and RBAC

Feature:

Tutor/Admin article management.

Explain:

* Tutor can create/edit
* Admin can create/edit/delete
* Student blocked from restricted operations
* Middleware checks token and role

Code evidence:

* articleRoutes
* authMiddleware
* roleMiddleware
* articleController

---

# 50. CODE REVIEW REFLECTION IDEA

Reviewed code:

Article routes and role middleware.

Best practice followed:

Authorization performed server-side instead of relying only on frontend.

Change made after review:

Improved route protection so DELETE article only allows admin.

Learning:

Always enforce permissions at API level because frontend controls can be bypassed.

---

# 51. TESTING COMMENTARY IDEA

Test session:

Role-based article access testing.

Tests performed:

* Student tried to create article
* Tutor created article
* Tutor tried to delete article
* Admin deleted article

Results:

* Student blocked with 403
* Tutor create successful
* Tutor delete blocked with 403
* Admin delete successful

Reflection:

Testing role permissions helped confirm the application met the client’s access control requirements.

---

# 52. CURRENT STATUS

Task 1:

Assigned to group mate.

Task 3:

Planning started.

Task 4:

System design planned.

Task 5:

Implementation not started.

Task 6:

Individual reflection pending.

---

# 53. NEXT ACTIONS

Immediate next step:

Create project folder and this MASTER_PLAN.md.

Then create folders:

```bash
mkdir IT6037_Project
cd IT6037_Project
mkdir backend frontend docs testing screenshots submission
```

Then create:

```text
MASTER_PLAN.md
docs/Requirements_And_Planning.md
docs/System_Design.md
testing/Testing_Document.md
```

---

# 54. CHATGPT VS CODE PROMPT

Use this prompt inside VS Code:

```text
You are acting as my senior backend engineer and technical lead for IT6037.

Read MASTER_PLAN.md first.

Follow the architecture, folder structure, API design, security rules, and assessment requirements exactly.

Do not rewrite working code unless necessary.

Do not introduce breaking changes.

Build the project step by step.

Current task: [WRITE CURRENT TASK HERE]
```

---

# 55. FIRST CODING TASK PROMPT

Use this after creating the folder:

```text
Read MASTER_PLAN.md.

Start Phase 4 backend implementation.

Create the backend folder structure and generate the initial Express server setup with:

- src/app.js
- src/server.js
- src/config/db.js
- .env.example
- package.json scripts

Use Express, dotenv, cors, helmet, and mongoose.

Keep the code clean and production-style.
```

---

# 56. DEFINITION OF DONE

A feature is done only when:

* Code works
* No console errors
* Route tested in Postman
* Correct HTTP status returned
* Role permissions verified
* Screenshot captured
* Git commit made
* MASTER_PLAN.md updated if needed

---

# 57. FINAL SUBMISSION STRUCTURE

```text
IT6037_Final_Submission/
│
├── Team_Documents/
│   ├── Team_Contract.pdf
│   ├── Requirements_And_Planning.pdf
│   ├── System_Design.pdf
│   └── Testing_Document.pdf
│
├── Individual_Documents/
│   ├── Reflective_Journal.pdf
│   ├── Peer_Evaluations.pdf
│   └── Self_Evaluation.pdf
│
├── Source_Code/
│   ├── backend/
│   └── frontend/
│
├── Evidence/
│   ├── Kanban/
│   ├── GitHub/
│   ├── Postman/
│   ├── Frontend/
│   └── Tutor_Approvals/
│
└── README.md
```

---

# 58. FINAL QUALITY CHECK

Before submission, confirm:

* App runs locally
* Backend connects to MongoDB
* Seed data loads
* Student can browse/search
* Tutor can add/edit
* Admin can add/edit/delete
* Student cannot add/edit/delete
* Tutor cannot delete
* Testing document complete
* System design complete
* Requirements planning complete
* GitHub evidence collected
* Screenshots collected
* Reflective journal complete
* Peer/self evaluations complete
* Final zip created

---

# 59. IMPORTANT NOTE

This master file controls the entire project.

Every future prompt should refer back to it.

If there is ever confusion, the architecture and decisions in this file are the source of truth.
