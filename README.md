# TurboVets Task Management System

# Secure Task Management System (RBAC)

A secure, role-based Task Management System built using an **Nx monorepo** with a focus on **authentication, authorization, and clean backend architecture**.

This project was implemented as part of a **Full-Stack Coding Challenge** to demonstrate:
- Real JWT authentication (no mock auth)
- Robust Role-Based Access Control (RBAC)
- Organization-scoped data isolation
- Clean, modular, and type-safe backend design

---

## Overview

The system allows users to manage tasks securely while enforcing access rules based on:
- **User role** (OWNER, ADMIN, VIEWER)
- **Organization hierarchy**

All access control is enforced **server-side**, ensuring security even if the frontend is bypassed.

---

## Tech Stack

### Backend
- Node.js
- Express.js
- TypeScript
- JWT (JSON Web Tokens)
- bcrypt (password hashing)
- Nx Workspace
- In-memory datastore (challenge scope)

### Frontend
- Angular (scaffolded)
- TailwindCSS
- Nx Workspace

---

## Monorepo Architecture (Nx)


apps/
├─ api/ # Backend (Express + TypeScript)
│ └─ src/
│ ├─ auth/ # Authentication & RBAC
│ │ ├─ auth.controller.ts
│ │ ├─ auth.routes.ts
│ │ ├─ auth.service.ts
│ │ ├─ auth.types.ts
│ │ ├─ jwt.constants.ts
│ │ ├─ jwt.middleware.ts
│ │ └─ roles.ts
│ ├─ tasks/ # Task resource
│ │ ├─ tasks.controller.ts
│ │ └─ tasks.routes.ts
│ └─ audit/
│ └─ audit.logger.ts
└- dashboard/ # Angular frontend



**Design rationale:**
- Authentication and authorization logic is centralized
- Business logic is separated from routing
- Easy to extend to database-backed persistence

---

## Authentication (JWT)

- Real authentication using **JWT**
- No mock users or bypassed security
- Passwords are securely hashed using **bcrypt**
- JWT payload includes:
  - `id` – user identifier
  - `role` – RBAC role
  - `orgId` – organization scope

Authentication is enforced globally via **Express middleware**.

---

### Login Endpoint

POST /auth/login


**Request**
```json
{
  "email": "owner@test.com",
  "password": "owner123"
}

Response

{
  "token": "<JWT_TOKEN>"
}

Roles & RBAC:
Supported Roles

1)OWNER

2)ADMIN

3)VIEWER

Role Hierarchy:
OWNER > ADMIN > VIEWER


Higher roles inherit permissions from lower roles.

Permissions Matrix
Action	          OWNER	ADMIN VIEWER
View tasks	        ✅    ✅	   ✅
Create tasks	    ✅	 ✅	   ❌
Update tasks	    ✅	 ✅	   ❌
Delete tasks	    ✅	 ❌	   ❌
View audit logs	    ✅	 ✅	   ❌

RBAC is enforced strictly on the backend, not just via UI checks.

Organization Scoping

1)Every user belongs to an organization (orgId)

2)Every task belongs to an organization

3)Users can only access tasks within their organization

4)Cross-organization access is blocked at the API layer

5)This ensures data isolation and multi-tenant safety.


Access Control Design

1)JWT Middleware

   Validates JWT

   Attaches authenticated user to req.user

2)RBAC Guard

   Evaluates role hierarchy

   Enforces permission rules

3)Organization Validation

   Prevents cross-org access

This layered approach ensures defense-in-depth security.

API Endpoints
Authentication
Method	 Endpoint	       Description
POST	/auth/login	  Authenticate user & issue JWT
📋 Tasks
Method	Endpoint	Access
POST	/tasks	OWNER, ADMIN
GET	/tasks	OWNER, ADMIN, VIEWER
PUT	/tasks/:id	OWNER, ADMIN
DELETE	/tasks/:id	OWNER only

All task endpoints are:

JWT-protected

Role-validated

Organization-scoped

Audit Logging: 

All protected actions are logged

Each audit entry records:

   userId

   role

   action

   resource

   timestamp

   result (SUCCESS / DENIED)

Audit logs are stored in memory (challenge scope) and printed to the console.

Running the Project
Backend
nx serve api


Backend runs on:

http://localhost:3333

Frontend
nx serve dashboard

## UI Note

The Angular dashboard is scaffolded for demonstration purposes.
All authentication, authorization, and RBAC enforcement is handled securely on the backend.
The UI relies entirely on backend validation for access control.

Sample CURL Commands:
Login
curl -X POST http://localhost:3333/auth/login \
-H "Content-Type: application/json" \
-d '{"email":"owner@test.com","password":"owner123"}'

Create Task
curl -X POST http://localhost:3333/tasks \
-H "Authorization: Bearer <TOKEN>" \
-H "Content-Type: application/json" \
-d '{"title":"Test Task","description":"RBAC works"}'

Get Tasks
curl http://localhost:3333/tasks \
-H "Authorization: Bearer <TOKEN>"

Seeded Users (for Evaluation):
Role	   Email	         Password
OWNER	owner@test.com       owner123
	                    
ADMIN	admin@test.com       admin123
	                         
VIEWER	viewer@test.com      viewer123
	

Future Improvements:

1)Persistent database (PostgreSQL / SQLite)

2)Refresh tokens & token rotation

3)Permission caching

4)Fine-grained permission model

5)Full Jest test coverage

6)CI/CD pipeline

7)Enhanced Angular UI with role-aware components

Evaluation Highlights:

1)Real JWT authentication (no mocks)

2)Secure RBAC with role inheritance

3)Organization-scoped data access

4)Clean Express + TypeScript architecture

5)Nx monorepo best practices

6)Clear, reviewer-friendly documentation

Notes:

1)In-memory storage is intentionally used to focus on security, RBAC correctness, and architecture

2)The system is designed to be production-ready with minimal changes