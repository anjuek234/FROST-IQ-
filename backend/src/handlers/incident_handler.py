
from utils.response import success_response, error_response
from services.incident_service import IncidentService


class IncidentHandler:

    def __init__(self):
        self.service = IncidentService()

    def get_incidents(self, event):
        try:
            incidents = self.service.get_all_incidents()
            return success_response(200, incidents)
        except Exception as error:
            return error_response(500, str(error))

    def get_incident(self, event):
        try:
            incident_id = event.get("pathParameters", {}).get("id")

            if not incident_id:
                return error_response(400, "Incident ID is required")

            incident = self.service.get_incident_by_id(incident_id)

            if not incident:
                return error_response(404, "Incident not found")

            return success_response(200, incident)

        except Exception as error:
            return error_response(500, str(error))

    def create_incident(self, event):
        try:
            import json

            body = json.loads(event.get("body") or "{}")

            required_fields = ["title", "location", "description"]

            for field in required_fields:
                if not body.get(field):
                    return error_response(
                        400, f"{field} is required"
                    )

            incident = self.service.create_incident(body)

            return success_response(201, incident)

        except ValueError:
            return error_response(400, "Invalid JSON body")
        except Exception as error:
            return error_response(500, str(error))


def get_incidents(event, context):
    return IncidentHandler().get_incidents(event)


def get_incident(event, context):
    return IncidentHandler().get_incident(event)


def create_incident(event, context):
    return IncidentHandler().create_incident(event)
