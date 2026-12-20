
def calculate_risk(
    temperature,
    population,
    vulnerability,
    emergency_level,
    accessibility,
    weather
):
    """
    Calculate an illustrative emergency risk score.
    Each input should be between 0 and 100.
    """

    values = [
        temperature,
        population,
        vulnerability,
        emergency_level,
        accessibility,
        weather
    ]

    if not all(0 <= value <= 100 for value in values):
        raise ValueError("All inputs must be between 0 and 100")

    risk_score = (
        0.25 * temperature
        + 0.20 * population
        + 0.20 * vulnerability
        + 0.15 * emergency_level
        + 0.10 * accessibility
        + 0.10 * weather
    )

    if risk_score >= 80:
        priority = "Critical"
    elif risk_score >= 60:
        priority = "High"
    elif risk_score >= 40:
        priority = "Medium"
    else:
        priority = "Low"

    return {
        "risk_score": round(risk_score, 2),
        "priority": priority
    }


# Test the function
if __name__ == "__main__":
    result = calculate_risk(
        temperature=90,
        population=85,
        vulnerability=95,
        emergency_level=90,
        accessibility=70,
        weather=95
    )

    print("WinterShield Risk Assessment")
    print("----------------------------")
    print("Risk Score:", result["risk_score"])
    print("Priority:", result["priority"])
