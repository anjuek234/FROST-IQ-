
from ortools.sat.python import cp_model


def optimize_resources(villages, available_resources):
    model = cp_model.CpModel()

    resources = list(available_resources.keys())

    # Create allocation variables
    allocation = {}

    for village in villages:
        name = village["name"]

        for resource in resources:
            demand = village["demand"].get(resource, 0)

            allocation[(name, resource)] = model.NewIntVar(
                0,
                demand,
                f"{name}_{resource}"
            )

    # Constraint: total allocation cannot exceed available stock
    for resource in resources:
        model.Add(
            sum(
                allocation[(village["name"], resource)]
                for village in villages
            ) <= available_resources[resource]
        )

    # Objective: prioritize villages with higher risk scores
    model.Maximize(
        sum(
            int(village["risk_score"] * 10)
            * allocation[(village["name"], resource)]
            for village in villages
            for resource in resources
        )
    )

    solver = cp_model.CpSolver()
    status = solver.Solve(model)

    if status not in (cp_model.OPTIMAL, cp_model.FEASIBLE):
        print("No feasible allocation found.")
        return {}

    results = {}

    for village in villages:
        name = village["name"]
        results[name] = {}

        for resource in resources:
            quantity = solver.Value(
                allocation[(name, resource)]
            )
            results[name][resource] = quantity

    return results


# Test the optimizer
if __name__ == "__main__":

    villages = [
        {
            "name": "Village A",
            "risk_score": 88.5,
            "demand": {
                "food": 100,
                "blankets": 50,
                "medicines": 20,
                "rescue_teams": 3
            }
        },
        {
            "name": "Village B",
            "risk_score": 60,
            "demand": {
                "food": 80,
                "blankets": 40,
                "medicines": 15,
                "rescue_teams": 2
            }
        },
        {
            "name": "Village C",
            "risk_score": 35,
            "demand": {
                "food": 50,
                "blankets": 20,
                "medicines": 10,
                "rescue_teams": 1
            }
        }
    ]

    available_resources = {
        "food": 120,
        "blankets": 60,
        "medicines": 25,
        "rescue_teams": 3
    }

    result = optimize_resources(
        villages,
        available_resources
    )

    print("\nWINTERSHIELD RESOURCE ALLOCATION")
    print("=" * 45)

    for village, resources in result.items():
        print("\n", village)

        for resource, quantity in resources.items():
            print(f"  {resource}: {quantity}")

    print("\nResource optimization completed!")
