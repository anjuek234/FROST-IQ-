
import json

from src.services.scenario_service import run_simulation
from src.utils.response import response


def lambda_handler(event, context):

    if event.get("httpMethod") != "POST":
        return response(405, {
            "message": "Method not allowed"
        })

    try:
        body = json.loads(event.get("body") or "{}")

        blocked_road = body.get("blockedRoad")

        if not blocked_road:
            return response(400, {
                "message": "Blocked road ID is required"
            })

        result = run_simulation(blocked_road)

        return response(200, {
            "message": "Simulation completed",
            "simulation": result
        })

    except ValueError as error:
        return response(400, {
            "message": str(error)
        })

    except Exception:
        return response(500, {
            "message": "Simulation failed"
        })
