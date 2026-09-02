from typing import Any, Optional
from pydantic import BaseModel, EmailStr, Field

ROLES = {"admin", "security_analyst", "soc_engineer", "security_manager"}

class SignupRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)
    role: str

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class EmployeeCreate(BaseModel):
    employee_id: str
    name: str
    department: str
    designation: str
    manager_id: Optional[int] = None
    device_info: Optional[str] = None
    access_privileges: Optional[str] = None

class EmployeeUpdate(BaseModel):
    name: Optional[str] = None
    department: Optional[str] = None
    designation: Optional[str] = None
    manager_id: Optional[int] = None
    device_info: Optional[str] = None
    access_privileges: Optional[str] = None

class LogRequest(BaseModel):
    employee_id: str
    event_type: str
    details: dict[str, Any] = {}
