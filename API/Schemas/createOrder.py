from pydantic import BaseModel


class createOrderSchema(BaseModel):
    name: str
    description: str
    image_url: str
    price: float
    type: str
    snacks: list[str] | None = None
    QuantityOfSnacks: int | None = None