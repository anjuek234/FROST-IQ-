
import boto3

from src.config.settings import AWS_REGION

dynamodb = boto3.resource(
    "dynamodb",
    region_name=AWS_REGION
)

sns = boto3.client(
    "sns",
    region_name=AWS_REGION
)


def get_table(table_name):
    return dynamodb.Table(table_name)
