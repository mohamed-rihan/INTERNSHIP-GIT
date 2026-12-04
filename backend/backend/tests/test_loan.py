
import pytest
from fastapi.testclient import TestClient

from app.main import app
from app.services.loan_service import calculate_emi, calculate_loan_details

client = TestClient(app)


@pytest.fixture
def created_loan_ids():
    """Track loan IDs created during a test and clean them up afterward."""
    ids = []
    yield ids
    for loan_id in ids:
        client.delete(f"/api/v1/loans/{loan_id}")


def test_calculate_emi():
    result = calculate_emi(1000000, 9, 120)
    assert round(result, 2) == 12667.58


def test_loan_eligibility():
    result = calculate_loan_details(
        loan_amount=1000000,
        annual_interest_rate=9,
        tenure_months=120,
        monthly_income=50000,
        existing_monthly_emi=5000
    )

    assert result["eligibility_status"] == "Eligible"
    assert result["maximum_affordable_emi"] == 20000


def test_loan_not_eligible():
    result = calculate_loan_details(
        loan_amount=3000000,
        annual_interest_rate=9,
        tenure_months=120,
        monthly_income=50000,
        existing_monthly_emi=5000
    )

    assert result["eligibility_status"] == "Not Eligible"


def test_root_and_health_endpoints():
    root_res = client.get("/")
    assert root_res.status_code == 200
    assert root_res.json()["status"] == "running"

    health_res = client.get("/health")
    assert health_res.status_code == 200
    assert health_res.json() == {"status": "healthy"}


def test_calculate_and_persist_loan(created_loan_ids):
    payload = {
        "loan_amount": 1000000,
        "annual_interest_rate": 9.0,
        "tenure_months": 120,
        "monthly_income": 50000,
        "existing_monthly_emi": 5000
    }
    response = client.post("/api/v1/loans/calculate", json=payload)
    assert response.status_code == 201

    data = response.json()
    assert isinstance(data["id"], int)
    created_loan_ids.append(data["id"])

    assert data["loan_amount"] == 1000000
    assert data["annual_interest_rate"] == 9.0
    assert data["tenure_months"] == 120
    assert data["monthly_income"] == 50000
    assert data["existing_monthly_emi"] == 5000
    assert data["monthly_emi"] == 12667.58
    assert data["maximum_affordable_emi"] == 20000.0
    assert data["eligibility_status"] == "Eligible"
    assert "created_at" in data


def test_get_all_and_single_loan(created_loan_ids):
    payload = {
        "loan_amount": 500000,
        "annual_interest_rate": 8.5,
        "tenure_months": 60,
        "monthly_income": 60000,
        "existing_monthly_emi": 0
    }
    create_res = client.post("/api/v1/loans/calculate", json=payload)
    assert create_res.status_code == 201
    loan_id = create_res.json()["id"]
    created_loan_ids.append(loan_id)

    list_res = client.get("/api/v1/loans")
    assert list_res.status_code == 200
    loans = list_res.json()
    assert any(item["id"] == loan_id for item in loans)

    detail_res = client.get(f"/api/v1/loans/{loan_id}")
    assert detail_res.status_code == 200
    assert detail_res.json()["id"] == loan_id
    assert detail_res.json()["loan_amount"] == 500000


def test_delete_loan():
    payload = {
        "loan_amount": 300000,
        "annual_interest_rate": 10.0,
        "tenure_months": 36,
        "monthly_income": 40000,
        "existing_monthly_emi": 2000
    }
    create_res = client.post("/api/v1/loans/calculate", json=payload)
    assert create_res.status_code == 201
    loan_id = create_res.json()["id"]

    delete_res = client.delete(f"/api/v1/loans/{loan_id}")
    assert delete_res.status_code == 200
    assert delete_res.json()["id"] == loan_id

    get_res = client.get(f"/api/v1/loans/{loan_id}")
    assert get_res.status_code == 404


@pytest.mark.parametrize(
    "invalid_payload",
    [
        {
            "loan_amount": 0,
            "annual_interest_rate": 9,
            "tenure_months": 120,
            "monthly_income": 50000,
            "existing_monthly_emi": 0
        },
        {
            "loan_amount": -100000,
            "annual_interest_rate": 9,
            "tenure_months": 120,
            "monthly_income": 50000,
            "existing_monthly_emi": 0
        },
        {
            "loan_amount": 100000,
            "annual_interest_rate": 105,
            "tenure_months": 120,
            "monthly_income": 50000,
            "existing_monthly_emi": 0
        },
        {
            "loan_amount": 100000,
            "annual_interest_rate": -1,
            "tenure_months": 120,
            "monthly_income": 50000,
            "existing_monthly_emi": 0
        },
        {
            "loan_amount": 100000,
            "annual_interest_rate": 9,
            "tenure_months": 0,
            "monthly_income": 50000,
            "existing_monthly_emi": 0
        },
        {
            "loan_amount": 100000,
            "annual_interest_rate": 9,
            "tenure_months": 700,
            "monthly_income": 50000,
            "existing_monthly_emi": 0
        },
        {
            "loan_amount": 100000,
            "annual_interest_rate": 9,
            "tenure_months": 120,
            "monthly_income": 0,
            "existing_monthly_emi": 0
        },
        {
            "loan_amount": 100000,
            "annual_interest_rate": 9,
            "tenure_months": 120,
            "monthly_income": 50000,
            "existing_monthly_emi": -500
        },
    ]
)
def test_invalid_loan_inputs(invalid_payload):
    response = client.post("/api/v1/loans/calculate", json=invalid_payload)
    assert response.status_code == 422


def test_missing_loan_id():
    get_res = client.get("/api/v1/loans/99999999")
    assert get_res.status_code == 404

    delete_res = client.delete("/api/v1/loans/99999999")
    assert delete_res.status_code == 404

    neg_res = client.get("/api/v1/loans/0")
    assert neg_res.status_code == 404


def test_cors_headers():
    for origin in ("http://localhost:5173", "http://127.0.0.1:5173"):
        res = client.options(
            "/api/v1/loans",
            headers={
                "Origin": origin,
                "Access-Control-Request-Method": "GET",
            },
        )
        assert res.status_code == 200
        assert res.headers.get("access-control-allow-origin") == origin
