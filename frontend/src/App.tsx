import { Routes, Route, useNavigate } from 'react-router-dom';
import Calculator from './pages/calculator';
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  ShieldCheck,
  Wallet,
  Sparkles,
  Calculator as CalculatorIcon,
  TrendingUp,
} from 'lucide-react'

const features = [
  {
    icon: CalculatorIcon,
    title: 'Smart EMI Calculator',
    description:
      'Understand your monthly repayment with a clear breakdown of principal and interest.',
  },
  {
    icon: ShieldCheck,
    title: 'Eligibility Insights',
    description:
      'Explore your estimated borrowing capacity using your income and existing commitments.',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Financial Clarity',
    description:
      'Visualise your repayment structure and make more informed financial decisions.',
  },
]

function Home() {
  const navigate = useNavigate();
  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* NAVIGATION */}
      <nav className="navbar">
        <a
          href="#home"
          className="brand"
          style={{ color: 'white', textDecoration: 'none' }}
        >
          <span className="brand-mark">
            <TrendingUp size={21} color="white" />
          </span>
          LoanWise<span className="gradient-text">.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>

        <button
          className="nav-cta"
          onClick={() =>
            document.getElementById('features')?.scrollIntoView({
              behavior: 'smooth',
            })
          }
        >
          Explore <ArrowUpRight size={15} />
        </button>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            A smarter way to plan your finances
          </div>

          <h1>
            Your money.
            <br />
            Your future.
            <br />
            <span className="gradient-text">Your clarity.</span>
          </h1>

          <p className="hero-description">
            Take control of your financial journey. Calculate EMIs,
            explore loan eligibility and discover a smarter way to
            plan your repayments.
          </p>

          <div className="hero-actions">
            <button
              className="primary-btn"
              onClick={() => navigate('/calculator')}>


              Explore LoanWise <ArrowRight size={16} />
            </button>

            <a href="#about" className="secondary-btn">
              Discover more ↗
            </a>
          </div>

          <div className="trust-line">
            <ShieldCheck size={16} color="#75dfbd" />
            Transparent estimates. Smarter decisions.
          </div>
        </motion.div>

        {/* FINANCIAL PREVIEW */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="glass-card calculator-preview">
            <div className="card-top">
              <div>
                <div className="card-label">YOUR FINANCIAL SNAPSHOT</div>
                <div style={{ marginTop: 6, fontWeight: 600 }}>
                  Loan overview
                </div>
              </div>
              <span className="live-pill">● PREVIEW</span>
            </div>

            <div className="emi-label">Illustrative monthly EMI</div>

            <div className="emi-amount">
              ₹10,624 <small>/ month</small>
            </div>

            <div className="preview-divider" />

            <div className="preview-row">
              <span>Principal amount</span>
              <strong>₹5,00,000</strong>
            </div>

            <div className="preview-row">
              <span>Interest rate</span>
              <strong>10% p.a.</strong>
            </div>

            <div className="preview-row">
              <span>Loan tenure</span>
              <strong>5 years</strong>
            </div>

            <div className="preview-divider" />

            <div className="card-label">REPAYMENT COMPOSITION</div>

            <div className="chart-bars">
              <div className="chart-principal" />
              <div className="chart-interest" />
            </div>

            <div className="chart-legend">
              <span>
                <i
                  className="legend-dot"
                  style={{ background: '#a58aff' }}
                />
                Principal
              </span>
              <span>
                <i
                  className="legend-dot"
                  style={{ background: '#55e2d2' }}
                />
                Interest
              </span>
            </div>
          </div>

          <div className="glass-card floating-note">
            <div className="note-icon">
              <Wallet size={18} />
            </div>
            <div>
              <div className="note-title">Financial clarity</div>
              <div className="note-subtitle">Plan with confidence</div>
            </div>
            <Sparkles size={15} color="#a994ff" />
          </div>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="features" id="features">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="eyebrow" style={{ margin: 'auto', display: 'flex', width: 'fit-content' }}>
            <span className="eyebrow-dot" />
            Everything in one place
          </div>

          <h2 className="section-heading">
            Finance, without the <span className="gradient-text">guesswork.</span>
          </h2>

          <p className="section-subtitle">
            Powerful tools to help you understand your borrowing potential.
          </p>
        </motion.div>

        <div className="feature-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.article
                className="feature-card"
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <div className="feature-icon">
                  <Icon size={21} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.article>
            )
          })}
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        style={{
          maxWidth: 800,
          margin: '0 auto',
          padding: '30px 25px 100px',
          textAlign: 'center',
        }}
      >
        <h2 className="section-heading">
          Making loan planning <span className="gradient-text">simpler.</span>
        </h2>
        <p className="hero-description" style={{ margin: '15px auto' }}>
          LoanWise brings loan calculations and affordability insights
          together in one simple experience.
        </p>
      </section>

      <footer className="footer">
        © 2026 LoanWise. Making loan planning simpler and more transparent.
        <br />
        Estimates are educational and do not guarantee loan approval.
      </footer>
    </main>
  )
}
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/calculator" element={<Calculator />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

export default App;

