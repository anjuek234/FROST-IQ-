
from datetime import datetime, timezone
from uuid import uuid4


def create_incident(
    title,
    description,
    incident_type,
    district,
    location,
    severity="Medium",
    reported_by=None
):
    return {
        "incident_id": str(uuid4()),
        "title": title,
        "description": description,
        "incident_type": incident_type,
        "district": district,
        "location": location,
        "severity": severity,
        "status": "Reported",
        "reported_by": reported_by,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "updated_at": datetime.now(timezone.utc).isoformat()
    }
