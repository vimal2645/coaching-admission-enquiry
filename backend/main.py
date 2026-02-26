import os
from typing import List

from bson import ObjectId
from dotenv import load_dotenv
from fastapi import FastAPI, Form, HTTPException, Body, Query, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm

from database import enquiry_collection, payment_collection
from models import EnquiryCreate, EnquiryOut

load_dotenv()

FRONTEND_ORIGIN = os.getenv("FRONTEND_ORIGIN", "http://localhost:3000")
ADMIN_USERNAME = os.getenv("ADMIN_USERNAME", "admin")
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "admin123")

app = FastAPI(title="Coaching Admission API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_ORIGIN, "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
async def health():
    return {"status": "ok"}


# ---------- ADMIN LOGIN ----------
@app.post("/api/admin/login")
async def admin_login(form_data: OAuth2PasswordRequestForm = Depends()):
    if form_data.username == ADMIN_USERNAME and form_data.password == ADMIN_PASSWORD:
        return {"access_token": "simple-admin-token", "token_type": "bearer"}
    else:
        raise HTTPException(status_code=401, detail="Invalid admin credentials")


# ---------- CREATE ENQUIRY ----------
@app.post("/api/enquiry")
async def create_enquiry(
    name: str = Form(...),
    email: str = Form(...),
    phone: str = Form(...),
    course: str = Form(...),
    amount: int = Form(...)
):
    """Create enquiry in MongoDB with payment_status=PENDING."""
    try:
        data = EnquiryCreate(
            name=name,
            email=email,
            phone=phone,
            course=course,
            amount=amount,
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

    enquiry_doc = {
        "name": data.name,
        "email": data.email,
        "phone": data.phone,
        "course": data.course,
        "amount": data.amount,
        "payment_status": "PENDING",
        "payment_reference": None,
    }
    result = enquiry_collection.insert_one(enquiry_doc)
    enquiry_id = str(result.inserted_id)

    return {
        "enquiry_id": enquiry_id,
        "amount": data.amount,
        "currency": "INR",
    }


# ---------- ADMIN: LIST ENQUIRIES ----------
@app.get("/api/enquiries", response_model=List[EnquiryOut])
async def list_enquiries():
    docs = []
    for doc in enquiry_collection.find().sort("_id", -1):
        item = EnquiryOut(
            id=str(doc["_id"]),
            name=doc["name"],
            email=doc["email"],
            phone=doc["phone"],
            course=doc["course"],
            amount=doc["amount"],
            payment_status=doc["payment_status"],
            payment_reference=doc.get("payment_reference"),
        )
        docs.append(item)
    return docs


# ---------- ADMIN: UPDATE PAYMENT STATUS ----------
@app.post("/api/enquiries/{enquiry_id}/status")
async def update_enquiry_status(
    enquiry_id: str,
    payment_status: str = Body(..., embed=True),  # "PENDING" or "SUCCESS"
    payment_reference: str | None = Body(default=None, embed=True),
):
    if payment_status not in ["PENDING", "SUCCESS"]:
        raise HTTPException(status_code=400, detail="Invalid status")

    try:
        oid = ObjectId(enquiry_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid enquiry ID")

    update_data = {"payment_status": payment_status}
    if payment_reference:
        update_data["payment_reference"] = payment_reference

    result = enquiry_collection.update_one(
        {"_id": oid},
        {"$set": update_data},
    )

    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Enquiry not found")

    return {"status": "ok", "payment_status": payment_status}


# ---------- STUDENT: LOOKUP STATUS ----------
@app.get("/api/enquiry-status")
async def enquiry_status(
    enquiry_id: str = Query(...),
    phone: str = Query(...)
):
    try:
        oid = ObjectId(enquiry_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid enquiry ID")

    doc = enquiry_collection.find_one({"_id": oid, "phone": phone})
    if not doc:
        raise HTTPException(status_code=404, detail="Enquiry not found")

    return {
        "id": str(doc["_id"]),
        "name": doc["name"],
        "course": doc["course"],
        "amount": doc["amount"],
        "payment_status": doc["payment_status"],
        "payment_reference": doc.get("payment_reference"),
    }
