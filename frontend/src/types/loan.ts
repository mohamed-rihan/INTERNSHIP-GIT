export interface LoanInput {
    loan_amount: number;
    annual_interest_rate: number;
    tenure_months: number;
    monthly_income: number;
    existing_monthly_emi: number;
}

export interface LoanResult {
    monthly_emi: number;
    total_interest: number;
    total_repayment: number;
    maximum_affordable_emi: number;
    estimated_eligible_loan_amount: number;
    eligibility_status: 'Eligible' | 'Not Eligible';
}

export const DEFAULT_LOAN_INPUT: LoanInput = {
    loan_amount: 500000,
    annual_interest_rate: 10,
    tenure_months: 60,
    monthly_income: 50000,
    existing_monthly_emi: 5000,
};

export const DEFAULT_FOIR = 50;