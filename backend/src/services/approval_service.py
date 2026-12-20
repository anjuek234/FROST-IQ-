
import os
import boto3
from datetime import datetime, timezone

from app.models.approval import create_approval

dynamodb = boto3.resource("dynamodb")

APPROVAL_TABLE = os.getenv(
    "APPROVAL_TABLE",
    "WinterShield-Approvals"
)


def get_table():
    return dynamodb.Table(APPROVAL_TABLE)


def submit_for_approval(data):
    approval = create_approval(
        request_id=data["request_id"],
        request_type=data["request_type"],
        submitted_by=data["submitted_by"]
    )

    get_table().put_item(Item=approval)

    return approval


def get_pending_approvals():
    response = get_table().scan(
        FilterExpression="#s = :pending",
        ExpressionAttributeNames={"#s": "status"},
        ExpressionAttributeValues={
            ":pending": "Pending"
        }
    )

    return response.get("Items", [])


def process_approval(
    approval_id,
    status,
    approved_by,
    remarks=None
):
    if status not in ["Approved", "Rejected"]:
        raise ValueError("Invalid approval status")

    response = get_table().update_item(
        Key={"approval_id": approval_id},
        UpdateExpression=(
            "SET #s = :status, "
            "approved_by = :user, "
            "remarks = :remarks, "
            "updated_at = :updated"
        ),
        ConditionExpression="#s = :pending",
        ExpressionAttributeNames={"#s": "status"},
        ExpressionAttributeValues={
            ":status": status,
            ":user": approved_by,
            ":remarks": remarks,
            ":updated": datetime.now(timezone.utc).isoformat(),
            ":pending": "Pending"
        },
        ReturnValues="ALL_NEW"
    )

    return response["Attributes"]
