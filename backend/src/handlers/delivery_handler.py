
import json

from src.services.delivery_service import (
    list_deliveries,
    register_delivery,
    change_delivery_status
)

from src.utils.response import response


def lambda_handler(event, context):

    method = event.get("httpMethod", "")
    params = event.get("pathParameters") or {}

    try:
        if method == "GET":
            return response(200, list_deliveries())

        if method == "POST":
            body = json.loads(event.get("body") or "{}")

            delivery = register_delivery(body)

            return response(201, {
                "message": "Delivery created successfully",
                "delivery": delivery
            })

        if method == "PATCH":
            delivery_id = params.get("id")

            if not delivery_id:
                return response(400, {
                    "message": "Delivery ID is required"
                })

            body = json.loads(event.get("body") or "{}")

            updated = change_delivery_status(
                delivery_id,
                body.get("status")
            )

            if not updated:
                return response(404, {
                    "message": "Delivery not found"
                })

            return response(200, {
                "message": "Delivery status updated",
                "delivery": updated
            })

        return response(405, {
            "message": "Method not allowed"
        })

    except ValueError as error:
        return response(400, {"message": str(error)})

    except Exception:
        return response(500, {
            "message": "Internal server error"
        })
