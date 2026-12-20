
import os
import boto3

sns = boto3.client("sns")

SNS_TOPIC_ARN = os.getenv("SNS_TOPIC_ARN")


def send_notification(subject, message):
    if not SNS_TOPIC_ARN:
        raise ValueError("SNS_TOPIC_ARN is not configured")

    response = sns.publish(
        TopicArn=SNS_TOPIC_ARN,
        Subject=subject[:100],
        Message=message
    )

    return {
        "message": "Notification submitted",
        "message_id": response["MessageId"]
    }


def notify_new_incident(incident):
    subject = "WinterShield Emergency Alert"

    message = (
        f"New emergency reported: {incident['title']}\n"
        f"District: {incident['district']}\n"
        f"Location: {incident['location']}\n"
        f"Severity: {incident['severity']}\n"
        f"Status: {incident['status']}"
    )

    return send_notification(subject, message)


def notify_delivery_status(delivery):
    subject = "WinterShield Delivery Update"

    message = (
        f"Delivery ID: {delivery['delivery_id']}\n"
        f"Destination: {delivery['destination']}\n"
        f"Status: {delivery['status']}"
    )

    return send_notification(subject, message)
