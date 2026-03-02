from sqlalchemy.orm import Session
from ..models import Product, Order
from .tax_service import fetch_current_tax_rates

BULK_DISCOUNT_THRESHOLD = 10
BULK_DISCOUNT_RATE = 0.1

async def create_order(db: Session, product_id: int, quantity: int):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise ValueError("Product not found")

    subtotal = product.base_price * quantity

    # Bulk discount
    if quantity > BULK_DISCOUNT_THRESHOLD:
        subtotal *= (1 - BULK_DISCOUNT_RATE)

    tax_rates = await fetch_current_tax_rates()
    tax_rate = tax_rates.get(product.category, 0)
    tax = subtotal * tax_rate
    total_price = subtotal + tax

    order = Order(
        product_id=product.id,
        quantity=quantity,
        subtotal=subtotal,
        tax=tax,
        total_price=total_price,
    )
    db.add(order)
    db.commit()
    db.refresh(order)
    return order