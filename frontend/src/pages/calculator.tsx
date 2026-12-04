import { useMemo, useState } from 'react';
import type { CSSProperties, ElementType } from 'react';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    Calculator as CalculatorIcon,
    CheckCircle2,
    AlertCircle,
    Wallet,
    Percent,
    CalendarDays,
    IndianRupee,
    TrendingUp,
    ShieldCheck,
} from 'lucide-react';

import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
} from 'recharts';

import { useNavigate } from 'react-router-dom';

import {
    DEFAULT_FOIR,
    DEFAULT_LOAN_INPUT,
    type LoanInput,
} from '../types/loan';

import { calculateLoan } from '../utils/loanCalculations_temp';

// FORMAT CURRENCY
const currency = (value: number) =>
    new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(value);


// REUSABLE INPUT FIELD
function InputField({
    label,
    value,
    onChange,
    min,
    max,
    step = 1,
    suffix = '',
    icon: Icon,
}: {
    label: string;
    value: number;
    onChange: (value: number) => void;
    min: number;
    max: number;
    step?: number;
    suffix?: string;
    icon: ElementType;
}) {
    return (
        <div className="input-group">

            <div className="input-heading">
                <label>{label}</label>
                <Icon size={16} />
            </div>

            <div className="number-input">
                <input
                    type="number"
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onChange={(e) => {
                        const next = Number(e.target.value);

                        if (e.target.value === '') {
                            onChange(0);
                        } else {
                            onChange(
                                Math.min(max, Math.max(min, next))
                            );
                        }
                    }}
                />

                <span>{suffix}</span>
            </div>

            <input
                className="loan-slider"
                type="range"
                min={min}
                max={max}
                step={step}
                value={Math.min(max, Math.max(min, value))}
                onChange={(e) =>
                    onChange(Number(e.target.value))
                }
                style={{
                    '--slider-progress':
                        `${((value - min) / (max - min)) * 100}%`,
                } as CSSProperties}
            />

            <div className="range-labels">
                <span>
                    {suffix === 'INR'
                        ? currency(min)
                        : `${min}${suffix}`}
                </span>

                <span>
                    {suffix === 'INR'
                        ? currency(max)
                        : `${max}${suffix}`}
                </span>
            </div>

        </div>
    );
}


// MAIN CALCULATOR COMPONENT
export default function Calculator() {

    const navigate = useNavigate();

    const [input, setInput] = useState<LoanInput>(
        DEFAULT_LOAN_INPUT
    );

    const [foir, setFoir] = useState(DEFAULT_FOIR);


    // UPDATE INPUT VALUES
    const update = (
        key: keyof LoanInput,
        value: number
    ) => {
        setInput((previous) => ({
            ...previous,
            [key]: value,
        }));
    };


    // CALCULATE LOAN RESULTS
    const result = useMemo(
        () => calculateLoan(input, foir),
        [input, foir]
    );


    // CHART DATA
    const chartData = [
        {
            name: 'Principal',
            value: input.loan_amount,
        },
        {
            name: 'Interest',
            value: result.total_interest,
        },
    ];

    const chartColors = ['#9b83ff', '#42d8cf'];


    // INPUT VALIDATION
    const valid =
        input.loan_amount > 0 &&
        input.annual_interest_rate >= 0 &&
        input.tenure_months > 0 &&
        input.monthly_income > 0 &&
        input.existing_monthly_emi >= 0 &&
        input.existing_monthly_emi <= input.monthly_income;


    return (

        <main className="app-shell calculator-page">

            <div className="ambient ambient-one" />
            <div className="ambient ambient-two" />


            {/* NAVIGATION */}

            <nav className="navbar calculator-navbar">

                <button
                    className="back-button"
                    onClick={() => navigate('/')}
                >
                    <ArrowLeft size={17} />
                    LoanWise
                </button>

                <span className="calculator-nav-label">
                    LOAN PLANNING STUDIO
                </span>

                <span className="live-pill">
                    ● LIVE CALCULATION
                </span>

            </nav>


            {/* MAIN CONTAINER */}

            <section className="calculator-container">


                {/* PAGE HEADING */}

                <motion.div
                    className="calculator-heading"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                >

                    <div className="eyebrow">
                        <span className="eyebrow-dot" />
                        YOUR FINANCIAL JOURNEY
                    </div>

                    <h1>
                        Let's make your
                        <br />
                        <span className="gradient-text">
                            next move smarter.
                        </span>
                    </h1>

                    <p>
                        Adjust your financial details and discover your
                        estimated EMI and borrowing capacity instantly.
                    </p>

                </motion.div>


                {/* CALCULATOR LAYOUT */}

                <div className="calculator-layout">


                    {/* LEFT SIDE - INPUTS */}

                    <motion.section
                        className="glass-card calculator-input-card"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >

                        <div className="calculator-card-heading">

                            <div className="feature-icon">
                                <CalculatorIcon size={21} />
                            </div>

                            <div>
                                <h2>Loan details</h2>
                                <p>
                                    Configure your loan requirements
                                </p>
                            </div>

                        </div>


                        {/* LOAN AMOUNT */}

                        <InputField
                            label="Loan amount"
                            value={input.loan_amount}
                            onChange={(v) =>
                                update('loan_amount', v)
                            }
                            min={10000}
                            max={10000000}
                            step={10000}
                            suffix="INR"
                            icon={IndianRupee}
                        />


                        {/* INTEREST RATE */}

                        <InputField
                            label="Annual interest rate"
                            value={input.annual_interest_rate}
                            onChange={(v) =>
                                update('annual_interest_rate', v)
                            }
                            min={0}
                            max={30}
                            step={0.1}
                            suffix="% p.a."
                            icon={Percent}
                        />


                        {/* LOAN TENURE */}

                        <div className="input-group">

                            <div className="input-heading">
                                <label>Loan tenure</label>
                                <CalendarDays size={16} />
                            </div>

                            <div className="tenure-options">

                                {[
                                    12, 24, 36, 60,
                                    84, 120, 180, 240,
                                ].map((months) => (

                                    <button
                                        key={months}
                                        className={
                                            input.tenure_months === months
                                                ? 'tenure-option active'
                                                : 'tenure-option'
                                        }
                                        onClick={() =>
                                            update(
                                                'tenure_months',
                                                months
                                            )
                                        }
                                    >
                                        {months / 12 < 1
                                            ? `${months}M`
                                            : `${months / 12}Y`}
                                    </button>

                                ))}

                            </div>

                            <p className="field-hint">
                                Selected: {input.tenure_months} months
                            </p>

                        </div>


                        <div className="section-separator" />


                        {/* FINANCIAL PROFILE */}

                        <div className="input-section-title">
                            <Wallet size={17} />
                            Your financial profile
                        </div>


                        {/* MONTHLY INCOME */}

                        <InputField
                            label="Monthly income"
                            value={input.monthly_income}
                            onChange={(v) =>
                                update('monthly_income', v)
                            }
                            min={1000}
                            max={1000000}
                            step={1000}
                            suffix="INR"
                            icon={IndianRupee}
                        />


                        {/* EXISTING EMI */}

                        <InputField
                            label="Existing monthly EMI"
                            value={input.existing_monthly_emi}
                            onChange={(v) =>
                                update('existing_monthly_emi', v)
                            }
                            min={0}
                            max={1000000}
                            step={500}
                            suffix="INR"
                            icon={Wallet}
                        />


                        {/* FOIR CONTROL */}

                        <div className="foir-control">

                            <div className="input-heading">
                                <label>FOIR assumption</label>
                                <strong>{foir}%</strong>
                            </div>

                            <input
                                className="loan-slider"
                                type="range"
                                min={30}
                                max={70}
                                step={5}
                                value={foir}
                                onChange={(e) =>
                                    setFoir(Number(e.target.value))
                                }
                                style={{
                                    '--slider-progress':
                                        `${((foir - 30) / 40) * 100}%`,
                                } as CSSProperties}
                            />

                            <p className="field-hint">
                                Configurable affordability assumption
                            </p>

                        </div>

                    </motion.section>



                    {/* RIGHT SIDE - RESULTS */}

                    <motion.section
                        className="calculator-results"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 }}
                    >


                        {/* EMI RESULT */}

                        <div className="glass-card emi-result-card">

                            <div className="result-topline">
                                <span>
                                    YOUR ESTIMATED MONTHLY EMI
                                </span>

                                <TrendingUp
                                    size={18}
                                    color="#9e89ff"
                                />
                            </div>

                            <div className="result-emi">
                                {currency(result.monthly_emi)}
                            </div>

                            <p>Monthly repayment amount</p>

                            <div className="result-mini-grid">

                                <div>
                                    <span>Principal</span>
                                    <strong>
                                        {currency(input.loan_amount)}
                                    </strong>
                                </div>

                                <div>
                                    <span>Interest</span>
                                    <strong>
                                        {currency(result.total_interest)}
                                    </strong>
                                </div>

                            </div>

                        </div>



                        {/* RESULT METRICS */}

                        <div className="result-metrics">

                            <div className="glass-card metric-card">

                                <span>Total interest</span>

                                <strong>
                                    {currency(result.total_interest)}
                                </strong>

                                <small>Interest payable</small>

                            </div>


                            <div className="glass-card metric-card">

                                <span>Total repayment</span>

                                <strong>
                                    {currency(result.total_repayment)}
                                </strong>

                                <small>Principal + interest</small>

                            </div>

                        </div>



                        {/* REPAYMENT CHART */}

                        <div className="glass-card chart-card">

                            <div className="chart-heading">

                                <div>
                                    <h3>Repayment composition</h3>

                                    <p>
                                        Principal vs interest distribution
                                    </p>
                                </div>

                            </div>


                            <div className="chart-content">

                                <div className="donut-chart">

                                    <ResponsiveContainer
                                        width="100%"
                                        height="100%"
                                    >

                                        <PieChart>

                                            <Pie
                                                data={chartData}
                                                dataKey="value"
                                                nameKey="name"
                                                innerRadius="67%"
                                                outerRadius="90%"
                                                paddingAngle={4}
                                                stroke="none"
                                            >

                                                {chartData.map(
                                                    (entry, index) => (

                                                        <Cell
                                                            key={entry.name}
                                                            fill={
                                                                chartColors[index]
                                                            }
                                                        />

                                                    )
                                                )}

                                            </Pie>


                                            <Tooltip
                                                formatter={(value) =>
                                                    currency(Number(value))
                                                }
                                                contentStyle={{
                                                    background: '#171525',
                                                    border: '1px solid #ffffff22',
                                                    borderRadius: '12px',
                                                    color: '#fff',
                                                }}
                                            />

                                        </PieChart>

                                    </ResponsiveContainer>

                                </div>



                                {/* CHART LEGEND */}

                                <div className="chart-legend-list">

                                    {chartData.map((item, index) => (

                                        <div key={item.name}>

                                            <span>
                                                <i
                                                    style={{
                                                        background:
                                                            chartColors[index],
                                                    }}
                                                />

                                                {item.name}
                                            </span>

                                            <strong>
                                                {currency(item.value)}
                                            </strong>

                                        </div>

                                    ))}

                                </div>

                            </div>

                        </div>



                        {/* ELIGIBILITY CARD */}

                        <div className="glass-card eligibility-card">

                            <div className="eligibility-header">

                                <div>

                                    <span>LOAN AFFORDABILITY</span>

                                    <h3>
                                        {valid
                                            ? result.eligibility_status
                                            : 'Check your inputs'}
                                    </h3>

                                </div>


                                {valid && (

                                    result.eligibility_status === 'Eligible' ? (

                                        <CheckCircle2
                                            color="#61e4b8"
                                            size={27}
                                        />

                                    ) : (

                                        <AlertCircle
                                            color="#ffb86b"
                                            size={27}
                                        />

                                    )

                                )}

                            </div>



                            {/* AFFORDABILITY METRICS */}

                            <div className="affordability-metrics">

                                <div>
                                    <span>
                                        Maximum affordable EMI
                                    </span>

                                    <strong>
                                        {currency(
                                            result.maximum_affordable_emi
                                        )}
                                    </strong>
                                </div>


                                <div>
                                    <span>
                                        Estimated eligible loan
                                    </span>

                                    <strong>
                                        {currency(
                                            result.estimated_eligible_loan_amount
                                        )}
                                    </strong>
                                </div>

                            </div>



                            {/* AFFORDABILITY INDICATOR */}

                            <div className="affordability-indicator">

                                <span
                                    style={{
                                        width: `${result.maximum_affordable_emi > 0
                                            ? Math.min(
                                                100,
                                                (
                                                    result.monthly_emi /
                                                    result.maximum_affordable_emi
                                                ) * 100
                                            )
                                            : 0
                                            }%`,
                                    }}
                                />

                            </div>



                            {/* DISCLAIMER */}

                            <p className="eligibility-note">

                                <ShieldCheck size={14} />

                                {valid
                                    ? 'Based on your selected FOIR assumption. Actual lender eligibility may differ.'
                                    : 'Please enter valid financial details. Existing EMI cannot exceed monthly income.'}

                            </p>

                        </div>

                    </motion.section>

                </div>



                {/* BOTTOM DISCLAIMER */}

                <div className="calculator-disclaimer">

                    <ShieldCheck size={15} />

                    LoanWise provides educational estimates, not guaranteed
                    loan approvals or official financial advice.

                </div>

            </section>

        </main>

    );

}