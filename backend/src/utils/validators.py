
import re
from datetime import datetime


def validate_email(email: str) -> bool:
    """Validate email format."""
    pattern = r"^[\w.+-]+@[\w-]+\.[\w.-]+$"
    return bool(re.match(pattern, email))


def validate_phone(phone: str) -> bool:
    """Validate a 10-digit phone number."""
    return bool(re.fullmatch(r"[6-9]\d{9}", phone))


def validate_password(password: str) -> bool:
    """Check basic password strength."""
    return (
        len(password) >= 8
        and re.search(r"[A-Z]", password)
        and re.search(r"[a-z]", password)
        and re.search(r"\d", password)
    ) is not None


def validate_required(value) -> bool:
    """Check whether a required value is provided."""
    return value is not None and str(value).strip() != ""


def validate_incident_severity(severity: str) -> bool:
    """Validate incident severity."""
    allowed = ["Low", "Medium", "High", "Critical"]
    return severity in allowed


def validate_incident_status(status: str) -> bool:
    """Validate incident status."""
    allowed = ["Reported", "Under Investigation", "Resolved", "Closed"]
    return status in allowed


def validate_positive_quantity(quantity: int) -> bool:
    """Check whether quantity is positive."""
    return quantity > 0


def validate_date(date_string: str) -> bool:
    """Validate date in YYYY-MM-DD format."""
    try:
        datetime.strptime(date_string, "%Y-%m-%d")
        return True
    except ValueError:
        return False
