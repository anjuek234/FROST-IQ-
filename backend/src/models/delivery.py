
from datetime import datetime, timezone
import uuid


VALID_STATUSES = [
    "Pending",
    "In Transit",
    "Delivered"
]


def create_delivery(data):
    return {
        "id": str(uuid.uuid4()),
        "origin": data["origin"],
        "destination": data["destination"],
        "district": data["district"],
        "state": data.get("state", "Himachal Pradesh"),
        "vehicle": data["vehicle"],
        "supplies": data["supplies"],
        "status": "Pending",
        "createdAt": datetime.now(timezone.utc).isoformat(),
        "updatedAt": datetime.now(timezone.utc).isoformat()
    }
