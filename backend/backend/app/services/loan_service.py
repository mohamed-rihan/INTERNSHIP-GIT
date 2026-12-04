
def calculate_emi(principal: float, annual_rate: float, tenure_months: int) -> float:
    """Calculate monthly EMI using the reducing balance method."""

    monthly_rate = annual_rate / (12 * 100)

    if monthly_rate == 0:
        return principal / tenure_months

    emi = (
        principal
        * monthly_rate
        * (1 + monthly_rate) ** tenure_months
        / ((1 + monthly_rate) ** tenure_months - 1)
    )

    return emi


def calculate_loan_details(
    loan_amount: float,
    annual_interest_rate: float,
    tenure_months: int,
    monthly_income: float,
    existing_monthly_emi: float,
    foir_limit: float = 0.50
) -> dict:

    # 1. Calculate monthly EMI
    monthly_emi = calculate_emi(
        loan_amount,
        annual_interest_rate,
        tenure_months
    )

    # 2. Calculate total repayment and interest
    total_repayment = monthly_emi * tenure_months
    total_interest = total_repayment - loan_amount

    # 3. Calculate maximum affordable EMI
    maximum_affordable_emi = (
        monthly_income * foir_limit
    ) - existing_monthly_emi

    maximum_affordable_emi = max(0, maximum_affordable_emi)

    # 4. Estimate eligible loan amount
    if annual_interest_rate == 0:
        eligible_loan_amount = maximum_affordable_emi * tenure_months
    else:
        monthly_rate = annual_interest_rate / (12 * 100)

        eligible_loan_amount = (
            maximum_affordable_emi
            * ((1 + monthly_rate) ** tenure_months - 1)
            / (
                monthly_rate
                * (1 + monthly_rate) ** tenure_months
            )
        )

    # 5. Determine eligibility
    eligibility_status = (
        "Eligible"
        if monthly_emi <= maximum_affordable_emi
        else "Not Eligible"
    )

    return {
        "monthly_emi": round(monthly_emi, 2),
        "total_interest": round(total_interest, 2),
        "total_repayment": round(total_repayment, 2),
        "maximum_affordable_emi": round(maximum_affordable_emi, 2),
        "estimated_eligible_loan_amount": round(eligible_loan_amount, 2),
        "eligibility_status": eligibility_status
    }
