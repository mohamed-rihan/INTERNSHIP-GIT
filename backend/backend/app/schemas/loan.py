
from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class LoanRequest(BaseModel):
    loan_amount: float = Field(gt=0, allow_inf_nan=False)
    annual_interest_rate: float = Field(ge=0, le=100, allow_inf_nan=False)
    tenure_months: int = Field(gt=0, le=600)
    monthly_income: float = Field(gt=0, allow_inf_nan=False)
    existing_monthly_emi: float = Field(default=0, ge=0, allow_inf_nan=False)


class LoanResponse(BaseModel):
    id: int
    loan_amount: float
    annual_interest_rate: float
    tenure_months: int
    monthly_income: float
    existing_monthly_emi: float
    monthly_emi: float
    total_interest: float
    total_repayment: float
    maximum_affordable_emi: float
    estimated_eligible_loan_amount: float
    eligibility_status: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class DeleteLoanResponse(BaseModel):
    message: str
    id: int
