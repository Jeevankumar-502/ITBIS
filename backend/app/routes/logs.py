from datetime import datetime, timezone
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException
from app.auth import require_role
from app.models import User
from app.mongo import activity_logs
from app.schemas import LogRequest

router = APIRouter()

@router.post("/ingest")
def receive_log(
    data: LogRequest,
    user: User = Depends(require_role("admin", "security_analyst", "soc_engineer", "security_manager")),
):
    entry = {
        "employee_id": data.employee_id,
        "event_type": data.event_type,
        "timestamp": datetime.now(timezone.utc),
        "details": data.details,
    }
    result = activity_logs.insert_one(entry)
    return {
        "message": "Log ingested",
        "event_type": data.event_type,
        "log_id": str(result.inserted_id),
    }

@router.get("")
def list_logs(
    employee_id: Optional[str] = None,
    limit: int = 50,
    user: User = Depends(require_role("admin", "security_analyst", "soc_engineer", "security_manager")),
):
    limit = min(max(limit, 1), 200)
    query = {"employee_id": employee_id} if employee_id else {}
    docs = list(activity_logs.find(query).sort("timestamp", -1).limit(limit))

    for doc in docs:
        doc["_id"] = str(doc["_id"])
        if isinstance(doc.get("timestamp"), datetime):
            doc["timestamp"] = doc["timestamp"].isoformat()

    return docs
