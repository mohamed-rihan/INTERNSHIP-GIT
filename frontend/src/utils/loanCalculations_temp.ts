import type { LoanInput, LoanResult } from '../types/loan';

export function calculateEMI(
    principal: number,
    annualRate: number,
    months: number
): number {
    if (principal <= 0 || months <= 0) return 0;

    const monthlyRate = annualRate / (12 * 100);

    if (monthlyRate === 0) {
        return principal / months;
    }

    const factor = Math.pow(1 + monthlyRate, months);

    return (
        (principal * monthlyRate * factor) /
        (factor - 1)
    );
}

export function calculateEligibleLoan(
    affordableEMI: number,
    annualRate: number,
    months: number
): number {
    if (affordableEMI <= 0 || months <= 0) return 0;

    const monthlyRate = annualRate / (12 * 100);

    if (monthlyRate === 0) {
        return affordableEMI * months;
    }

    const factor = Math.pow(1 + monthlyRate, months);

    return (
        affordableEMI *
        ((factor - 1) / (monthlyRate * factor))
    );
}

export function calculateLoan(
    input: LoanInput,
    foir: number = 50
): LoanResult {
    const {
        loan_amount,
        annual_interest_rate,
        tenure_months,
        monthly_income,
        existing_monthly_emi,
    } = input;

    const monthly_emi = calculateEMI(
        loan_amount,
        annual_interest_rate,
        tenure_months
    );

    const total_repayment = monthly_emi * tenure_months;

    const total_interest = Math.max(
        0,
        total_repayment - loan_amount
    );

    const maximum_affordable_emi = Math.max(
        0,
        (monthly_income * foir) / 100 - existing_monthly_emi
    );

    const estimated_eligible_loan_amount = calculateEligibleLoan(
        maximum_affordable_emi,
        annual_interest_rate,
        tenure_months
    );

    const eligibility_status =
        monthly_emi <= maximum_affordable_emi &&
            maximum_affordable_emi > 0
            ? 'Eligible'
            : 'Not Eligible';

    return {
        monthly_emi,
        total_interest,
        total_repayment,
        maximum_affordable_emi,
        estimated_eligible_loan_amount,
        eligibility_status,
    };
}