
from datetime import datetime, timezone


def create_warehouse(data):
    return {
        "id": data["id"],
        "name": data["name"],
        "location": data["location"],
        "district": data["district"],
        "state": data["state"],
        "country": data.get("country", "India"),
        "address": data["address"],
        "facilityType": data["facilityType"],
        "latitude": data.get("latitude"),
        "longitude": data.get("longitude"),
        "inventory": data.get("inventory", []),
        "stockStatus": data.get("stockStatus", "Not verified"),
        "operationalStatus": data.get(
            "operationalStatus", "Verification required"
        ),
        "source": data.get("source"),
        "verifiedFacility": data.get("verifiedFacility", False),
        "emergencyStockVerified": data.get(
            "emergencyStockVerified", False
        ),
        "lastVerified": data.get("lastVerified"),
        "createdAt": datetime.now(timezone.utc).isoformat()
    }
