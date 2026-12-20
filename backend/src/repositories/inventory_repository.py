
from sqlalchemy.orm import Session
from models.inventory import Inventory


def create_inventory(db: Session, inventory_data: dict):
    inventory = Inventory(**inventory_data)
    db.add(inventory)
    db.commit()
    db.refresh(inventory)
    return inventory


def get_inventory(db: Session, inventory_id: int):
    return db.query(Inventory).filter(
        Inventory.id == inventory_id
    ).first()


def get_all_inventory(db: Session):
    return db.query(Inventory).all()


def update_inventory(db: Session, inventory_id: int, update_data: dict):
    inventory = get_inventory(db, inventory_id)

    if not inventory:
        return None

    for key, value in update_data.items():
        if hasattr(inventory, key):
            setattr(inventory, key, value)

    db.commit()
    db.refresh(inventory)
    return inventory


def delete_inventory(db: Session, inventory_id: int):
    inventory = get_inventory(db, inventory_id)

    if not inventory:
        return False

    db.delete(inventory)
    db.commit()
    return True
