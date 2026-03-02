from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..schemas import OrderCreate, OrderOut
from ..config import SessionLocal
from ..services.order_service import create_order
from ..models import Order

router = APIRouter()

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/orders", response_model=OrderOut)
async def post_order(order: OrderCreate, db: Session = Depends(get_db)):
    try:
        return await create_order(db, order.product_id, order.quantity)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))

@router.get("/orders", response_model=list[OrderOut])
def get_orders(db: Session = Depends(get_db)):
    orders = db.query(Order).all()
    return orders



