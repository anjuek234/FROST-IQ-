
from src.config.aws_config import get_table
from src.config.settings import DELIVERY_TABLE


def get_delivery_table():
    return get_table(DELIVERY_TABLE)


def get_all_deliveries():
    result = get_delivery_table().scan()
    return result.get("Items", [])


def get_delivery(delivery_id):
    result = get_delivery_table().get_item(
        Key={"id": delivery_id}
    )
    return result.get("Item")


def save_delivery(delivery):
    get_delivery_table().put_item(Item=delivery)
    return delivery


def update_delivery_status(delivery_id, status, updated_at):
    result = get_delivery_table().update_item(
        Key={"id": delivery_id},
        UpdateExpression="SET #status = :status, updatedAt = :updated_at",
        ExpressionAttributeNames={
            "#status": "status"
        },
        ExpressionAttributeValues={
            ":status": status,
            ":updated_at": updated_at
        },
        ConditionExpression="attribute_exists(id)",
        ReturnValues="ALL_NEW"
    )

    return result.get("Attributes")
