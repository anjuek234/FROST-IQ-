
from src.config.aws_config import get_table
from src.config.settings import WAREHOUSE_TABLE


def get_warehouse_table():
    return get_table(WAREHOUSE_TABLE)


def get_all_warehouses():
    result = get_warehouse_table().scan()
    return result.get("Items", [])


def get_warehouse(warehouse_id):
    result = get_warehouse_table().get_item(
        Key={"id": warehouse_id}
    )
    return result.get("Item")


def save_warehouse(warehouse):
    get_warehouse_table().put_item(Item=warehouse)
    return warehouse
