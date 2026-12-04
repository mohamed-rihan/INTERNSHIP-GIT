
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.loans import router as loans_router

app = FastAPI(
    title="LoanWise API",
    description="Loan Eligibility and EMI Calculator",
    version="1.0.0"
)

# Allow frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register loan routes
app.include_router(loans_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to LoanWise API",
        "status": "running"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}
