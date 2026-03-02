from app.config import SessionLocal
from app.models import Product

db = SessionLocal()

db.add_all([
    Product(name="Laptop", base_price=1000, category="Electronics"),
    Product(name="Notebook", base_price=5, category="Office"),
    Product(name="Burger", base_price=10, category="Food"),
])

db.commit()
db.close()