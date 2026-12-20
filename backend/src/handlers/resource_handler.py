
import json

from utils.response import success_response, error_response
from services.resource_service import ResourceService


class ResourceHandler:

    def __init__(self):
        self.service = ResourceService()

    def get_resources(self, event):
        try:
            resources = self.service.get_all_resources()
            return success_response(200, resources)
        except Exception as error:
            return error_response(500, str(error))

    def get_resource(self, event):
        try:
            resource_id = event.get("pathParameters", {}).get("id")

            if not resource_id:
                return error_response(400, "Resource ID is required")

            resource = self.service.get_resource_by_id(resource_id)

            if not resource:
                return error_response(404, "Resource not found")

            return success_response(200, resource)

        except Exception as error:
            return error_response(500, str(error))

    def create_resource(self, event):
        try:
            body = json.loads(event.get("body") or "{}")

            required_fields = ["name", "category", "quantity"]

            for field in required_fields:
                if field not in body or body[field] in (None, ""):
                    return error_response(
                        400, f"{field} is required"
                    )

            resource = self.service.create_resource(body)

            return success_response(201, resource)

        except ValueError:
            return error_response(400, "Invalid JSON body")
        except Exception as error:
            return error_response(500, str(error))

    def update_resource(self, event):
        try:
            resource_id = event.get("pathParameters", {}).get("id")

            if not resource_id:
                return error_response(400, "Resource ID is required")

            body = json.loads(event.get("body") or "{}")

            resource = self.service.update_resource(resource_id, body)

            if not resource:
                return error_response(404, "Resource not found")

            return success_response(200, resource)

        except ValueError:
            return error_response(400, "Invalid JSON body")
        except Exception as error:
            return error_response(500, str(error))


def get_resources(event, context):
    return ResourceHandler().get_resources(event)


def get_resource(event, context):
    return ResourceHandler().get_resource(event)


def create_resource(event, context):
    return ResourceHandler().create_resource(event)


def update_resource(event, context):
    return ResourceHandler().update_resource(event)
