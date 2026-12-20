
import json

from utils.response import success_response, error_response
from services.risk_service import RiskService


class RiskHandler:

    def __init__(self):
        self.service = RiskService()

    def assess_risk(self, event):
        try:
            body = json.loads(event.get("body") or "{}")

            if not body:
                return error_response(
                    400, "Risk assessment details are required"
                )

            result = self.service.assess_risk(body)

            return success_response(200, result)

        except ValueError:
            return error_response(400, "Invalid JSON body")
        except Exception as error:
            return error_response(500, str(error))


def assess_risk(event, context):
    return RiskHandler().assess_risk(event)
