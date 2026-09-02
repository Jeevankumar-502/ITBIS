from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User
from app.auth import require_role

router = APIRouter()

@router.get("/users")
def list_users(
    db: Session = Depends(get_db),
    user: User = Depends(require_role("admin")),
):
    users = db.query(User).order_by(User.id).all()
    return [
        {"id": u.id, "email": u.email, "role": u.role}
        for u in users
    ]
