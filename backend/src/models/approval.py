
from datetime import datetime, timezone
from uuid import uuid4


def create_approval(
    request_id,
    request_type,
    submitted_by
):
    return {
        "approval_id": str(uuid4()),
        "request_id": request_id,
        "request_type": request_type,
        "submitted_by": submitted_by,
        "approved_by": None,
        "status": "Pending",
        "remarks": None,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "updated_at": datetime.now(timezone.utc).isoformat()
    }


def update_approval(
    approval,
    status,
    approved_by,
    remarks=None
):
    if status not in ["Approved", "Rejected"]:
        raise ValueError("Invalid approval status")

    approval["status"] = status
    approval["approved_by"] = approved_by
    approval["remarks"] = remarks
    approval["updated_at"] = datetime.now(timezone.utc).isoformat()

    return approval
