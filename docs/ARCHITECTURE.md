# Milestone 1 Architecture

## Four layers

1. Clients/Users
   - Security Analysts
   - SOC Engineers
   - Security Managers
   - Admins

2. API Gateway
   - FastAPI
   - Routing
   - Authentication
   - Rate limiting can be added in a later hardening phase

3. Backend services/modules
   - Identity/authentication
   - Employee identity/profile
   - Activity collection
   - Behavioral profiling
   - Anomaly detection
   - Risk scoring
   - Investigation
   - Alerting

   Milestone 1 implements the foundation for identity, employee profiles, and activity collection. ML/anomaly analysis is planned for Milestone 2.

4. Data layer
   - PostgreSQL: users, employees, incidents, alerts
   - MongoDB: activity logs and behavioral analytics
