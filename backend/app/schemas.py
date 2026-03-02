from pydantic import BaseModel, Field

class OrderCreate(BaseModel):
    product_id: int
    quantity: int = Field(..., gt=0)

class OrderOut(BaseModel):
    id: int
    product_id: int
    quantity: int
    subtotal: float
    tax: float
    total_price: float
    status: str

    class Config:
        orm_mode = True

class ProductOut(BaseModel):
    id: int
    name: str
    category: str
    base_price: float

    class Config:
        orm_mode = True