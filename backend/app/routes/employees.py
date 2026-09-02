from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Employee, User
from app.schemas import EmployeeCreate, EmployeeUpdate
from app.auth import require_role

router = APIRouter()

@router.post("")
def create_employee(
    data: EmployeeCreate,
    db: Session = Depends(get_db),
    user: User = Depends(require_role("admin", "security_manager")),
):
    if db.query(Employee).filter(Employee.employee_id == data.employee_id).first():
        raise HTTPException(status_code=409, detail="Employee ID already exists")

    employee = Employee(**data.model_dump())
    db.add(employee)
    db.commit()
    db.refresh(employee)

    return {"message": "Employee onboarded", "employee_id": employee.employee_id}

@router.get("")
def list_employees(
    db: Session = Depends(get_db),
    user: User = Depends(require_role("admin", "security_analyst", "soc_engineer", "security_manager")),
):
    employees = db.query(Employee).order_by(Employee.id).all()
    return employees

@router.get("/{employee_id}")
def get_employee(
    employee_id: str,
    db: Session = Depends(get_db),
    user: User = Depends(require_role("admin", "security_analyst", "soc_engineer", "security_manager")),
):
    employee = db.query(Employee).filter(Employee.employee_id == employee_id).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
    return employee

@router.put("/{employee_id}")
def update_employee(
    employee_id: str,
    data: EmployeeUpdate,
    db: Session = Depends(get_db),
    user: User = Depends(require_role("admin", "security_manager")),
):
    employee = db.query(Employee).filter(Employee.employee_id == employee_id).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")

    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(employee, key, value)

    db.commit()
    db.refresh(employee)
    return employee

@router.delete("/{employee_id}")
def delete_employee(
    employee_id: str,
    db: Session = Depends(get_db),
    user: User = Depends(require_role("admin")),
):
    employee = db.query(Employee).filter(Employee.employee_id == employee_id).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")

    db.delete(employee)
    db.commit()
    return {"message": "Employee deleted"}
