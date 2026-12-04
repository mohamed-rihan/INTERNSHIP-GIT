
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.core.config import settings
from app.database.connection import get_db
from app.database.models import Loan
from app.schemas.loan import DeleteLoanResponse, LoanRequest, LoanResponse
from app.services.loan_service import calculate_loan_details

router = APIRouter(
    prefix="/api/v1/loans",
    tags=["Loans"]
)


@router.post(
    "/calculate",
    response_model=LoanResponse,
    status_code=status.HTTP_201_CREATED
)
def calculate_loan(request: LoanRequest, db: Session = Depends(get_db)):
    """Calculate loan EMI and eligibility, then persist the record."""
    result = calculate_loan_details(
        loan_amount=request.loan_amount,
        annual_interest_rate=request.annual_interest_rate,
        tenure_months=request.tenure_months,
        monthly_income=request.monthly_income,
        existing_monthly_emi=request.existing_monthly_emi,
        foir_limit=settings.FOIR_LIMIT
    )

    loan_record = Loan(
        loan_amount=request.loan_amount,
        annual_interest_rate=request.annual_interest_rate,
        tenure_months=request.tenure_months,
        monthly_income=request.monthly_income,
        existing_monthly_emi=request.existing_monthly_emi,
        monthly_emi=result["monthly_emi"],
        total_interest=result["total_interest"],
        total_repayment=result["total_repayment"],
        maximum_affordable_emi=result["maximum_affordable_emi"],
        estimated_eligible_loan_amount=result["estimated_eligible_loan_amount"],
        eligibility_status=result["eligibility_status"]
    )

    try:
        db.add(loan_record)
        db.commit()
        db.refresh(loan_record)
    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to save loan calculation."
        )

    return loan_record


@router.get("", response_model=list[LoanResponse])
def get_all_loans(
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=100, ge=1, le=500),
    db: Session = Depends(get_db)
):
    """Retrieve all saved loan records ordered from newest to oldest."""
    try:
        loans = (
            db.query(Loan)
            .order_by(Loan.created_at.desc(), Loan.id.desc())
            .offset(skip)
            .limit(limit)
            .all()
        )
    except SQLAlchemyError:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to retrieve loan records."
        )

    return loans


def _get_loan_or_404(db: Session, loan_id: int) -> Loan:
    """Fetch a loan record by ID or raise 404 if invalid or missing."""
    if loan_id <= 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Loan record with id {loan_id} not found."
        )

    loan = db.query(Loan).filter(Loan.id == loan_id).first()
    if loan is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Loan record with id {loan_id} not found."
        )

    return loan


@router.get("/{loan_id}", response_model=LoanResponse)
def get_loan_by_id(loan_id: int, db: Session = Depends(get_db)):
    """Retrieve a single loan record by ID."""
    try:
        return _get_loan_or_404(db, loan_id)
    except HTTPException:
        raise
    except SQLAlchemyError:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to retrieve loan record."
        )


@router.delete("/{loan_id}", response_model=DeleteLoanResponse)
def delete_loan(loan_id: int, db: Session = Depends(get_db)):
    """Delete a loan record by ID."""
    try:
        loan = _get_loan_or_404(db, loan_id)
        db.delete(loan)
        db.commit()
    except HTTPException:
        raise
    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to delete loan record."
        )

    return DeleteLoanResponse(
        message="Loan record deleted successfully",
        id=loan_id
    )
