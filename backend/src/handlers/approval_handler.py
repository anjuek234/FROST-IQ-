
import json

from utils.response import success_response, error_response
from services.approval_service import ApprovalService


class ApprovalHandler:

    def __init__(self):
        self.service = ApprovalService()

    def get_approvals(self, event):
        try:
            approvals = self.service.get_all_approvals()
            return success_response(200, approvals)
        except Exception as error:
            return error_response(500, str(error))

    def create_approval(self, event):
        try:
            body = json.loads(event.get("body") or "{}")

            required_fields = ["requestType", "requestedBy", "description"]

            for field in required_fields:
                if not body.get(field):
                    return error_response(
                        400, f"{field} is required"
                    )

            approval = self.service.create_approval(body)

            return success_response(201, approval)

        except ValueError:
            return error_response(400, "Invalid JSON body")
        except Exception as error:
            return error_response(500, str(error))

    def update_approval_status(self, event):
        try:
            approval_id = event.get("pathParameters", {}).get("id")

            if not approval_id:
                return error_response(400, "Approval ID is required")

            body = json.loads(event.get("body") or "{}")
            status = body.get("status")

            allowed_statuses = ["Pending", "Approved", "Rejected"]

            if status not in allowed_statuses:
                return error_response(
                    400,
                    "Status must be Pending, Approved, or Rejected"
                )

            approval = self.service.update_approval_status(
                approval_id, status
            )

            if not approval:
                return error_response(404, "Approval not found")

            return success_response(200, approval)

        except ValueError:
            return error_response(400, "Invalid JSON body")
        except Exception as error:
            return error_response(500, str(error))


def get_approvals(event, context):
    return ApprovalHandler().get_approvals(event)


def create_approval(event, context):
    return ApprovalHandler().create_approval(event)


def update_approval_status(event, context):
    return ApprovalHandler().update_approval_status(event)
