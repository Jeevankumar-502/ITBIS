# Milestone 1 Database Schema

## PostgreSQL

### users
- id: integer, primary key
- email: unique string
- password_hash: string
- role: string

### employees
- id: integer, primary key
- employee_id: unique string
- name: string
- department: string
- designation: string
- manager_id: nullable foreign key
- device_info: nullable string
- access_privileges: nullable string

### incidents
- id
- employee_id
- status
- severity
- created_at

### alerts
- id
- employee_id
- severity
- message
- created_at

## MongoDB

### activity_logs
```json
{
  "employee_id": "EMP1001",
  "event_type": "login",
  "timestamp": "2026-08-31T00:00:00Z",
  "details": {
    "ip_address": "192.168.1.10",
    "device": "laptop-01"
  }
}
```

The `details` object is intentionally flexible because different event types can contain different fields.
