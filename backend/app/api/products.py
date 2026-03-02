from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..schemas import ProductOut
from ..config import SessionLocal
from ..models import Product

router = APIRouter()

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/products", response_model=list[ProductOut])
def get_products(db: Session = Depends(get_db)):
  products = db.query(Product).all()
  return products