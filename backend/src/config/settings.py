
import os
from dotenv import load_dotenv

load_dotenv()

AWS_REGION = os.getenv("AWS_REGION", "ap-south-1")

WAREHOUSE_TABLE = os.getenv(
    "WAREHOUSE_TABLE", "FrostIQ-Warehouses"
)

DELIVERY_TABLE = os.getenv(
    "DELIVERY_TABLE", "FrostIQ-Deliveries"
)

INCIDENT_TABLE = os.getenv(
    "INCIDENT_TABLE", "FrostIQ-Incidents"
)

INVENTORY_TABLE = os.getenv(
    "INVENTORY_TABLE", "FrostIQ-Inventory"
)

SNS_TOPIC_ARN = os.getenv("SNS_TOPIC_ARN", "")

ENVIRONMENT = os.getenv("ENVIRONMENT", "development")
