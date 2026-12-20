
def generate_explanation(village_name, risk_score, priority, allocation):

    if priority == "Critical":
        message = "Immediate emergency support is required."
    elif priority == "High":
        message = "High priority support should be provided."
    elif priority == "Medium":
        message = "The village needs regular monitoring and support."
    else:
        message = "The village has a low risk level. Continue monitoring."

    explanation = f"""
WINTERSHIELD AI EMERGENCY REPORT
================================

Village: {village_name}
Risk Score: {risk_score}
Priority: {priority}

AI Explanation:
{village_name} has a {priority.lower()} risk level
with a risk score of {risk_score}.

{message}

Recommended Resource Allocation:
"""

    for resource, quantity in allocation.items():
        explanation += f"- {resource}: {quantity}\n"

    return explanation


if __name__ == "__main__":

    sample_allocation = {
        "food": 100,
        "blankets": 50,
        "medicines": 20,
        "rescue_teams": 3
    }

    result = generate_explanation(
        village_name="Village A",
        risk_score=88.5,
        priority="Critical",
        allocation=sample_allocation
    )

    print(result)
