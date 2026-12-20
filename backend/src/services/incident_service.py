
import os
import boto3
from boto3.dynamodb.conditions import Key
from datetime import datetime, timezone

from app.models.incident import create_incident

dynamodb = boto3.resource("dynamodb")

INCIDENT_TABLE = os.getenv("INCIDENT_TABLE", "WinterShield-Incidents")


def get_table():
    return dynamodb.Table(INCIDENT_TABLE)


def create_new_incident(data):
    incident = create_incident(
        title=data["title"],
        description=data["description"],
        incident_type=data["incident_type"],
        district=data["district"],
        location=data["location"],
        severity=data.get("severity", "Medium"),
        reported_by=data.get("reported_by")
    )

    get_table().put_item(Item=incident)

    return incident


def get_incident(incident_id):
    response = get_table().get_item(
        Key={"incident_id": incident_id}
    )

    return response.get("Item")


def get_all_incidents():
    response = get_table().scan()
    return response.get("Items", [])


def update_incident_status(incident_id, status):
    valid_statuses = [
        "Reported",
        "Under Review",
        "Approved",
        "Resolved",
        "Rejected"
    ]

    if status not in valid_statuses:
        raise ValueError("Invalid incident status")

    response = get_table().update_item(
        Key={"incident_id": incident_id},
        UpdateExpression="SET #s = :status, updated_at = :updated",
        ExpressionAttributeNames={"#s": "status"},
        ExpressionAttributeValues={
            ":status": status,
            ":updated": datetime.now(timezone.utc).isoformat()
        },
        ReturnValues="ALL_NEW"
    )

    return response["Attributes"]
