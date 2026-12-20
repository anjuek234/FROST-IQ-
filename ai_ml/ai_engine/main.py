
from risk_assessment import calculate_risk
from resource_optimizer import optimize_resources
from route_planner import create_road_network, find_delivery_route
from scenario_simulator import simulate_road_closure
from explanation_generator import generate_explanation


# --------------------------------
# 1. VILLAGE DETAILS
# --------------------------------

villages = [
    {
        "name": "Village A",
        "temperature": 90,
        "population": 85,
        "vulnerability": 95,
        "emergency_level": 90,
        "accessibility": 70,
        "weather": 95,
        "demand": {
            "food": 100,
            "blankets": 50,
            "medicines": 20,
            "rescue_teams": 3
        }
    },
    {
        "name": "Village B",
        "temperature": 60,
        "population": 70,
        "vulnerability": 65,
        "emergency_level": 55,
        "accessibility": 50,
        "weather": 60,
        "demand": {
            "food": 80,
            "blankets": 40,
            "medicines": 15,
            "rescue_teams": 2
        }
    },
    {
        "name": "Village C",
        "temperature": 30,
        "population": 40,
        "vulnerability": 35,
        "emergency_level": 25,
        "accessibility": 30,
        "weather": 35,
        "demand": {
            "food": 50,
            "blankets": 20,
            "medicines": 10,
            "rescue_teams": 1
        }
    }
]


# --------------------------------
# 2. RISK ASSESSMENT
# --------------------------------

print("\nWINTERSHIELD EMERGENCY RISK REPORT")
print("=" * 50)

for village in villages:

    result = calculate_risk(
        temperature=village["temperature"],
        population=village["population"],
        vulnerability=village["vulnerability"],
        emergency_level=village["emergency_level"],
        accessibility=village["accessibility"],
        weather=village["weather"]
    )

    village["risk_score"] = result["risk_score"]
    village["priority"] = result["priority"]

    print("\nVillage:", village["name"])
    print("Risk Score:", village["risk_score"])
    print("Priority:", village["priority"])


# --------------------------------
# 3. RESOURCE OPTIMIZATION
# --------------------------------

available_resources = {
    "food": 120,
    "blankets": 60,
    "medicines": 25,
    "rescue_teams": 3
}

allocation_result = optimize_resources(
    villages,
    available_resources
)

print("\nWINTERSHIELD RESOURCE ALLOCATION")
print("=" * 50)

for village, resources in allocation_result.items():

    print("\nVillage:", village)

    for resource, quantity in resources.items():
        print(resource, ":", quantity)


# --------------------------------
# 4. DELIVERY ROUTE PLANNING
# --------------------------------

road_network = create_road_network()

print("\nWINTERSHIELD DELIVERY ROUTES")
print("=" * 50)

for village in villages:

    destination = village["name"]

    route, distance = find_delivery_route(
        road_network,
        "Depot",
        destination
    )

    print("\nDestination:", destination)

    if route:
        print("Route:", " -> ".join(route))
        print("Distance:", distance, "km")
    else:
        print("No available route!")


# --------------------------------
# 5. ROAD CLOSURE SIMULATION
# --------------------------------

simulate_road_closure(
    road_network,
    "Junction 1",
    "Village A"
)


# --------------------------------
# 6. AI EXPLANATION GENERATOR
# --------------------------------

print("\nWINTERSHIELD AI EXPLANATIONS")
print("=" * 50)

for village in villages:

    name = village["name"]

    explanation = generate_explanation(
        village_name=name,
        risk_score=village["risk_score"],
        priority=village["priority"],
        allocation=allocation_result.get(name, {})
    )

    print(explanation)


# --------------------------------
# FINAL MESSAGE
# --------------------------------

print("\n" + "=" * 50)
print("WINTERSHIELD AI ENGINE COMPLETED!")
print("All five modules executed successfully.")
print("=" * 50)
