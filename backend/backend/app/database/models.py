
from sqlalchemy import Column, Integer, Float, String, DateTime
from sqlalchemy.sql import func

from app.database.connection import Base


class Loan(Base):
    __tablename__ = "loans"

    id = Column(Integer, primary_key=True, index=True)

    # Applicant inputs
    loan_amount = Column(Float, nullable=False)
    annual_interest_rate = Column(Float, nullable=False)
    tenure_months = Column(Integer, nullable=False)
    monthly_income = Column(Float, nullable=False)
    existing_monthly_emi = Column(Float, default=0)

    # Calculated results
    monthly_emi = Column(Float, nullable=False)
    total_interest = Column(Float, nullable=False)
    total_repayment = Column(Float, nullable=False)
    maximum_affordable_emi = Column(Float, nullable=False)
    estimated_eligible_loan_amount = Column(Float, nullable=False)
    eligibility_status = Column(String(30), nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
