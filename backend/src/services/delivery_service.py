
from datetime import datetime, timezone

from src.models.delivery import (
    create_delivery,
    VALID_STATUSES
)

from src.repositories.delivery_repository import (
    get_all_deliveries,
    get_delivery,
    save_delivery,
    update_delivery_status
)


def list_deliveries():
    return get_all_deliveries()


def register_delivery(data):
    required = [
        "origin",
        "destination",
        "district",
        "vehicle",
        "supplies"
    ]

    for field in required:
        if not data.get(field):
            raise ValueError(f"{field} is required")

    delivery = create_delivery(data)

    return save_delivery(delivery)


def change_delivery_status(delivery_id, status):
    if status not in VALID_STATUSES:
        raise ValueError("Invalid delivery status")

    if not get_delivery(delivery_id):
        return None

    updated_at = datetime.now(timezone.utc).isoformat()

    return update_delivery_status(
        delivery_id,
        status,
        updated_at
    )
