
from datetime import datetime, timezone
from uuid import uuid4


def create_inventory_item(
    warehouse_id,
    item_name,
    category,
    quantity,
    unit="units"
):
    return {
        "inventory_id": str(uuid4()),
        "warehouse_id": warehouse_id,
        "item_name": item_name,
        "category": category,
        "quantity": quantity,
        "unit": unit,
        "stock_status": "Available" if quantity > 0 else "Out of Stock",
        "last_updated": datetime.now(timezone.utc).isoformat()
    }
