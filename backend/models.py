from pydantic import BaseModel, EmailStr, Field
from typing import Optional

class EnquiryCreate(BaseModel):
    name: str = Field(..., min_length=2)
    email: EmailStr
    phone: str = Field(..., min_length=10, max_length=15)
    course: str
    amount: int  # INR

class EnquiryOut(BaseModel):
    id: str
    name: str
    email: EmailStr
    phone: str
    course: str
    amount: int
    payment_status: str
    payment_reference: Optional[str] = None
