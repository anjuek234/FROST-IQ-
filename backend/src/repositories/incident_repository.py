
from sqlalchemy.orm import Session
from models.incident import Incident


def create_incident(db: Session, incident_data: dict):
    incident = Incident(**incident_data)
    db.add(incident)
    db.commit()
    db.refresh(incident)
    return incident


def get_incident(db: Session, incident_id: int):
    return db.query(Incident).filter(
        Incident.id == incident_id
    ).first()


def get_all_incidents(db: Session):
    return db.query(Incident).all()


def update_incident(db: Session, incident_id: int, update_data: dict):
    incident = get_incident(db, incident_id)

    if not incident:
        return None

    for key, value in update_data.items():
        if hasattr(incident, key):
            setattr(incident, key, value)

    db.commit()
    db.refresh(incident)
    return incident


def delete_incident(db: Session, incident_id: int):
    incident = get_incident(db, incident_id)

    if not incident:
        return False

    db.delete(incident)
    db.commit()
    return True
