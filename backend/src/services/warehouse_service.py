
from src.models.warehouse import create_warehouse

from src.repositories.warehouse_repository import (
    get_all_warehouses,
    get_warehouse,
    save_warehouse
)


def list_warehouses():
    return get_all_warehouses()


def find_warehouse(warehouse_id):
    return get_warehouse(warehouse_id)


def register_warehouse(data):
    required_fields = [
        "id",
        "name",
        "location",
        "district",
        "state",
        "address",
        "facilityType"
    ]

    for field in required_fields:
        if not data.get(field):
            raise ValueError(f"{field} is required")

    if get_warehouse(data["id"]):
        raise ValueError("Warehouse ID already exists")

    warehouse = create_warehouse(data)

    return save_warehouse(warehouse)
