# ITBIS — Milestone 1
AI-Powered Insider Threat Detection & Behavioral Security Intelligence Platform

This implementation covers the requirements in the Milestone 1 student handout:
- Architecture and database schema
- FastAPI backend
- Next.js frontend
- CORS
- Signup/login
- bcrypt password hashing
- JWT authentication
- Role-based access control
- Employee CRUD
- MongoDB activity-log ingestion
- GitHub branch/submission workflow

## Stack
- Backend: Python, FastAPI, SQLAlchemy
- Structured DB: PostgreSQL
- Activity logs: MongoDB
- Authentication: JWT + bcrypt
- Frontend: Next.js + Axios

## 1. Start databases

The easiest option is Docker:

```bash
docker compose up -d postgres mongo
```

PostgreSQL:
- host: localhost
- port: 5432
- database: itbis
- user: itbis
- password: itbis_password

MongoDB:
- mongodb://localhost:27017

## 2. Start backend

Mac/Linux:

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

Windows:

```powershell
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

Open:
http://127.0.0.1:8000/docs

The first signup can use any of the four project roles. For a demo, create an admin first.

## 3. Start frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Open:
http://localhost:3000

## Demo flow

1. Sign up as `admin`.
2. Log in.
3. Create an employee.
4. List/view employees.
5. Ingest sample activity logs.
6. Verify the log in MongoDB.
7. Create another user with a different role and test that `/admin/users` is blocked.
8. Commit and push your student branch.
9. Create a pull request to `main`.

## API endpoints

Authentication:
- POST `/auth/signup`
- POST `/auth/login`
- GET `/auth/me`

Employees:
- POST `/employees`
- GET `/employees`
- GET `/employees/{employee_id}`
- PUT `/employees/{employee_id}`
- DELETE `/employees/{employee_id}`

Activity logs:
- POST `/logs/ingest`
- GET `/logs`

Admin:
- GET `/admin/users`

Health:
- GET `/`

## Roles

- `admin`
- `security_analyst`
- `soc_engineer`
- `security_manager`

Role examples:
- Admin/manager: onboard employees
- Admin/analyst/SOC engineer: view employees
- Admin: user-management endpoint

## Architecture

```mermaid
flowchart TD
    U[Security Analysts / SOC Engineers / Managers / Admins]
    F[Next.js Frontend]
    A[FastAPI API Gateway]
    AUTH[Authentication + RBAC]
    EMP[Employee Service]
    LOG[Activity Log Ingestion]
    PG[(PostgreSQL)]
    MG[(MongoDB)]

    U --> F
    F --> A
    A --> AUTH
    A --> EMP
    A --> LOG
    EMP --> PG
    AUTH --> PG
    LOG --> MG
```

## GitHub submission

Use the mentor-provided repository and your own student branch; do not work directly on `main`.

```bash
git checkout -b student-yourname
git add .
git commit -m "Complete milestone 1"
git push -u origin student-yourname
```

Then open a pull request from your branch to `main`. Do not merge it yourself.
