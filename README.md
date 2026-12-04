# LoanWise – Loan Eligibility & EMI Calculator

A full-stack web application that calculates loan EMIs, estimates loan eligibility, and helps users understand their repayment capacity based on income and existing financial commitments.

**Project Status:** Under Development

---

## 1. Project Overview

LoanWise is designed to simplify loan planning by allowing users to enter their financial details and receive an estimated loan repayment and affordability analysis.

The application calculates:

- Monthly EMI
- Total interest payable
- Total repayment amount
- Maximum affordable EMI
- Estimated eligible loan amount
- Estimated loan eligibility status

**Disclaimer:** LoanWise provides educational estimates based on configurable assumptions. It does not guarantee loan approval or replace an official bank or financial institution assessment.

## 2. Key Features

### Loan Calculation
- Calculate monthly EMI using the reducing-balance method.
- Calculate total interest and total repayment.
- Support different loan amounts, interest rates and repayment tenures.

### Loan Eligibility Estimation
- Evaluate affordability using monthly income.
- Consider existing monthly EMI commitments.
- Estimate maximum affordable EMI.
- Estimate eligible loan amount using an assumed FOIR.

### Financial Summary
- Present EMI and repayment breakdown.
- Display estimated eligibility status.
- Visualize principal and interest distribution.

### Future Enhancements
- User authentication.
- Calculation history.
- Interactive financial dashboard.
- Downloadable loan reports.
- Multiple loan comparison.

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Programming Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| API Communication | Axios |
| Charts | Recharts |
| Backend | Python |
| Backend Framework | FastAPI |
| Data Validation | Pydantic |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Database Driver | Psycopg |
| Testing | Pytest |
| API Documentation | Swagger / OpenAPI |
| Version Control | Git and GitHub |

## 4. System Architecture

The application follows a client-server architecture with separate frontend, backend, business logic and database layers.

```text
                 USER
                   |
                   v
        +----------------------+
        |     React Frontend   |
        |   TypeScript + Vite  |
        +----------------------+
                   |
                   | HTTP / JSON
                   | Axios
                   v
        +----------------------+
        |     FastAPI Backend  |
        |      REST API        |
        +----------------------+
                   |
                   v
        +----------------------+
        |   Pydantic Schemas   |
        |   Request Validation |
        +----------------------+
                   |
                   v
        +----------------------+
        |   Service Layer      |
        | EMI & Eligibility    |
        | Calculation Logic    |
        +----------------------+
                   |
                   v
        +----------------------+
        |   SQLAlchemy ORM     |
        +----------------------+
                   |
                   v
        +----------------------+
        |    PostgreSQL DB     |
        | Calculation History  |
        +----------------------+
```

### Architecture Responsibilities

**Frontend Layer**
- Collect user financial information.
- Send requests to the backend.
- Display EMI calculations and eligibility results.
- Visualize financial summaries.

**API Layer**
- Handle HTTP requests.
- Validate incoming data.
- Return structured JSON responses.

**Service Layer**
- Perform EMI calculations.
- Calculate affordability.
- Estimate eligible loan amounts.
- Determine estimated eligibility status.

**Database Layer**
- Store calculation records.
- Retrieve previous calculations when history functionality is implemented.

## 5. Application Workflow

1. User enters loan amount, annual interest rate and tenure.
2. User enters monthly income and existing monthly EMI.
3. Frontend sends the information to the FastAPI backend.
4. Pydantic validates the request.
5. The service layer performs EMI and eligibility calculations.
6. SQLAlchemy can store the calculation record in PostgreSQL.
7. Backend returns the calculation results as JSON.
8. Frontend displays the financial summary.

## 6. EMI Calculation Logic

LoanWise uses the reducing-balance EMI formula:

\[
EMI = \frac{P \times r \times (1+r)^n}{(1+r)^n-1}
\]

Where:

- P = Principal loan amount
- r = Monthly interest rate
- n = Loan tenure in months

Monthly interest rate:

\[
r = \frac{\text{Annual Interest Rate}}{12 \times 100}
\]

Total repayment:

\[
Total\ Repayment = EMI \times n
\]

Total interest:

\[
Total\ Interest = Total\ Repayment - P
\]

### Loan Affordability

An illustrative FOIR assumption of 50% is used for the initial eligibility model.

\[
Maximum\ Affordable\ EMI =
(Monthly\ Income \times 0.50) - Existing\ EMI
\]

The estimated eligible loan amount can then be calculated using the affordable EMI, interest rate and tenure.

The FOIR percentage should be configurable and may differ between lenders.

## 7. Backend API Design

### Calculate Loan EMI and Eligibility

**Endpoint**

`POST /api/v1/loans/calculate`

**Request Body**

```json
{
  "loan_amount": 500000,
  "annual_interest_rate": 10,
  "tenure_months": 60,
  "monthly_income": 50000,
  "existing_monthly_emi": 5000
}
```

**Planned Response Example**

```json
{
  "monthly_emi": 10623.52,
  "total_interest": 137411.20,
  "total_repayment": 637411.20,
  "maximum_affordable_emi": 20000,
  "estimated_eligible_loan_amount": 941000,
  "eligibility_status": "Eligible"
}
```

The response structure and exact values will be finalized during backend implementation.

## 8. Project Directory Structure

```text
LoanWise/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   │
│   │   ├── database/
│   │   │   ├── connection.py
│   │   │   └── models.py
│   │   │
│   │   ├── schemas/
│   │   │   └── loan.py
│   │   │
│   │   ├── routes/
│   │   │   └── loans.py
│   │   │
│   │   ├── services/
│   │   │   └── loan_service.py
│   │   │
│   │   └── core/
│   │       └── config.py
│   │
│   ├── tests/
│   └── requirements.txt
│
├── README.md
└── .gitignore
```

This represents the intended project structure. Frontend files and additional backend modules will be added during development.

## 9. Development Workflow

The team follows a feature-branch Git workflow.

```text
                 main
                   |
          +--------+--------+
          |        |        |
          v        v        v
       ashik     char    feature branches
          |        |
          v        v
       Backend   Frontend
       Work      Work
          |        |
          v        v
       Pull      Pull
       Request   Request
          |        |
          +--------+
              |
              v
       Review by Team Lead
              |
              v
        Merge into main
```

### Git Guidelines

1. `main` is the stable integration branch.
2. Each developer works on their assigned branch.
3. Developers commit and push changes to their own branches.
4. Pull requests are created for code review.
5. The team lead reviews and merges approved changes.
6. Developers should avoid pushing directly to `main`.

## 10. Team Responsibilities

| Team Member | Role | Responsibility |
|---|---|---|
| Rihan | Team Lead | Repository management, integration, PR reviews and merging |
| Ashik | Backend Developer | FastAPI, Python business logic, PostgreSQL and API development |
| Char | Frontend Developer | React UI, dashboard, API integration and data visualization |

## 11. Local Development Setup

### Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python3 -m venv .venv
```

Activate it:

```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the FastAPI development server once the application entry point is implemented:

```bash
uvicorn app.main:app --reload
```

API documentation will be available at:

`http://127.0.0.1:8000/docs`

### Frontend Setup

Once the frontend has been created:

```bash
cd frontend
npm install
npm run dev
```

## 12. Testing

Backend testing will use Pytest.

Planned testing coverage:

- EMI calculation accuracy.
- Interest and repayment calculations.
- Loan eligibility and affordability.
- Input validation.
- API endpoint responses.
- Database operations.

## 13. Future Scope

- User registration and authentication.
- Loan calculation history.
- Multiple loan comparison.
- PDF report generation.
- Improved eligibility models.
- Configurable lender-specific affordability assumptions.
- Deployment to a cloud environment.

---

**LoanWise – Making Loan Planning Simpler and More Transparent.**
