
import os
import boto3
from datetime import datetime, timezone

from app.models.inventory import create_inventory_item

dynamodb = boto3.resource("dynamodb")

INVENTORY_TABLE = os.getenv(
    "INVENTORY_TABLE",
    "WinterShield-Inventory"
)


def get_table():
    return dynamodb.Table(INVENTORY_TABLE)


def add_resource(data):
    quantity = data["quantity"]

    if not isinstance(quantity, int) or isinstance(quantity, bool) or quantity < 0:
        raise ValueError("Quantity must be a non-negative integer")

    item = create_inventory_item(
        warehouse_id=data["warehouse_id"],
        item_name=data["item_name"],
        category=data["category"],
        quantity=quantity,
        unit=data.get("unit", "units")
    )

    get_table().put_item(Item=item)

    return item


def get_warehouse_resources(warehouse_id):
    response = get_table().query(
        IndexName="warehouse_id-index",
        KeyConditionExpression="warehouse_id = :warehouse",
        ExpressionAttributeValues={
            ":warehouse": warehouse_id
        }
    )

    return response.get("Items", [])


def update_resource_quantity(inventory_id, quantity):
    if not isinstance(quantity, int) or isinstance(quantity, bool) or quantity < 0:
        raise ValueError("Quantity must be a non-negative integer")

    response = get_table().update_item(
        Key={"inventory_id": inventory_id},
        UpdateExpression=(
            "SET quantity = :quantity, "
            "stock_status = :status, "
            "last_updated = :updated"
        ),
        ExpressionAttributeValues={
            ":quantity": quantity,
            ":status": "Available" if quantity > 0 else "Out of Stock",
            ":updated": datetime.now(timezone.utc).isoformat()
        },
        ReturnValues="ALL_NEW"
    )

    return response["Attributes"]
