
import json

from src.services.warehouse_service import (
    list_warehouses,
    find_warehouse,
    register_warehouse
)

from src.utils.response import response


def lambda_handler(event, context):

    method = event.get("httpMethod", "")
    params = event.get("pathParameters") or {}

    try:
        if method == "GET":
            warehouse_id = params.get("id")

            if warehouse_id:
                warehouse = find_warehouse(warehouse_id)

                if not warehouse:
                    return response(404, {
                        "message": "Warehouse not found"
                    })

                return response(200, warehouse)

            return response(200, list_warehouses())

        if method == "POST":
            body = json.loads(event.get("body") or "{}")

            warehouse = register_warehouse(body)

            return response(201, {
                "message": "Warehouse registered",
                "warehouse": warehouse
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
