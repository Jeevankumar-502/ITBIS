# Milestone 1 Demo Checklist

## Architecture
- [ ] Explain the 4 layers.
- [ ] Explain why PostgreSQL is used for structured data.
- [ ] Explain why MongoDB is used for activity logs.

## Backend/frontend
- [ ] `GET /` returns ITBIS backend is running.
- [ ] `/docs` opens FastAPI Swagger UI.
- [ ] Next.js frontend opens on port 3000.
- [ ] CORS allows frontend to call backend.

## Authentication
- [ ] Signup works.
- [ ] Password is stored as a bcrypt hash.
- [ ] Login returns a JWT.
- [ ] `/auth/me` requires a valid Bearer token.
- [ ] Token has an expiry.

## RBAC
- [ ] Admin can call `/admin/users`.
- [ ] A non-admin receives HTTP 403 from `/admin/users`.
- [ ] Employee onboarding is restricted to admin/security_manager.

## Employee management
- [ ] Create employee.
- [ ] List employees.
- [ ] Get employee.
- [ ] Update employee.
- [ ] Delete employee as admin.

## Logs
- [ ] POST `/logs/ingest`.
- [ ] Login event stored.
- [ ] File download event stored.
- [ ] USB connect event stored.
- [ ] Logs visible through GET `/logs`.
- [ ] Verify records in MongoDB.

## GitHub
- [ ] Own student branch.
- [ ] Commit.
- [ ] Push.
- [ ] Pull Request to main.
- [ ] Do not merge yourself.
