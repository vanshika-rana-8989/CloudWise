
import { useState } from "react";
import {
  Cloud, LayoutDashboard, Calculator, ChartNoAxesCombined,
  History, Settings, ArrowUpRight, Sparkles, Server,
  Database, Wifi, CheckCircle2
} from "lucide-react";
import "./App.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

function App() {
  const [form, setForm] = useState({
    app_type: "web",
    users: 1000,
    storage: 50,
    compute: 2,
    bandwidth: 100
  });

  const [result, setResult] = useState(null);
  const [cost, setCost] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    setCost(null);

    const data = {
      ...form,
      users: Number(form.users),
      storage: Number(form.storage),
      compute: Number(form.compute),
      bandwidth: Number(form.bandwidth)
    };

    try {
      const [recResponse, costResponse] = await Promise.all([
        fetch(`${API}/recommend`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
        }),
        fetch(`${API}/calculate`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
        })
      ]);

      if (!recResponse.ok || !costResponse.ok) {
        const failedResponse = !recResponse.ok ? recResponse : costResponse;
        const errorData = await failedResponse.json().catch(() => null);
        const detail = errorData?.detail;
        let message = `Backend request failed (${failedResponse.status}).`;

        if (Array.isArray(detail)) {
          message = detail.map((item) => item.msg).join("; ");
        } else if (typeof detail === "string") {
          message = detail;
        }

        throw new Error(message);
      }

      setResult(await recResponse.json());
      setCost(await costResponse.json());
    } catch (error) {
      if (error instanceof TypeError) {
        setError("Unable to connect to CloudWise backend. Please check that it is running.");
      } else {
        setError(`Backend error: ${error.message || "The request could not be processed."}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon"><Cloud size={25} /></div>
          <span>Cloud<span className="logo-light">Wise</span></span>
        </div>

        <p className="side-label">WORKSPACE</p>

        <a className="side-link active" href="#overview">
          <LayoutDashboard size={19} /> Dashboard
        </a>
        <a className="side-link" href="#advisor">
          <Sparkles size={19} /> Cloud Advisor
        </a>
        <a className="side-link" href="#results">
          <ChartNoAxesCombined size={19} /> Cost Analysis
        </a>
        <a className="side-link" href="#history">
          <History size={19} /> History
        </a>

        <div className="sidebar-bottom">
          <div className="help-card">
            <Cloud size={24} />
            <strong>Cloud made simple.</strong>
            <p>Make smarter infrastructure decisions with CloudWise.</p>
          </div>
          <a className="side-link" href="#overview">
            <Settings size={19} /> Settings
          </a>
          <div className="profile">
            <div className="avatar">CW</div>
            <div>
              <strong>CloudWise User</strong>
              <small>Free Workspace</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content" id="overview">

        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace / Dashboard</span>
            <h2>Cloud Overview</h2>
          </div>
          <div className="top-right">
            <span className="status"><span /> System Online</span>
            <div className="avatar top-avatar">CW</div>
          </div>
        </header>

        <section className="welcome">
          <div>
            <span className="welcome-tag">
              <Sparkles size={14} /> SMART CLOUD INTELLIGENCE
            </span>
            <h1>Make your cloud decisions <br />
              <span>with confidence.</span>
            </h1>
            <p>
              Analyze your application requirements, discover
              the right cloud model and understand your estimated costs.
            </p>
            <a href="#advisor" className="primary-link">
              Explore Cloud Advisor <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="hero-graphic">
            <div className="orb orb-one" />
            <div className="orb orb-two" />
            <div className="cloud-illustration">
              <Cloud size={100} strokeWidth={1.2} />
            </div>
            <div className="floating-chip chip-one">
              <Server size={17} /> IaaS
            </div>
            <div className="floating-chip chip-two">
              <Database size={17} /> PaaS
            </div>
            <div className="floating-chip chip-three">
              <CheckCircle2 size={17} /> Smart insights
            </div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue"><Cloud /></div>
            <div className="stat-title">Cloud Models</div>
            <h2>03</h2>
            <small>IaaS · PaaS · SaaS</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple"><Calculator /></div>
            <div className="stat-title">Cost Calculator</div>
            <h2>Ready</h2>
            <small>Instant cost estimation</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon green"><ChartNoAxesCombined /></div>
            <div className="stat-title">Cloud Analysis</div>
            <h2>Smart</h2>
            <small>Requirement-based insights</small>
          </div>
        </section>

        <section className="work-area" id="advisor">
          <div className="section-heading">
            <div>
              <span className="section-tag">GET STARTED</span>
              <h2>Cloud Service Advisor</h2>
              <p>Configure your requirements to get a personalized recommendation.</p>
            </div>
            <span className="live-badge"><span /> Live Analysis</span>
          </div>

          <div className="content-grid">
            <div className="panel form-panel">
              <div className="panel-heading">
                <div className="panel-icon"><Calculator size={20} /></div>
                <div>
                  <h3>Application Requirements</h3>
                  <p>Enter your infrastructure needs</p>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <label>Application Type</label>
                <select name="app_type" value={form.app_type} onChange={handleChange}>
                  <option value="web">Web Application</option>
                  <option value="mobile">Mobile Application</option>
                  <option value="other">Business Software</option>
                  <option value="data">Data Processing</option>
                </select>

                <div className="input-row">
                  <div>
                    <label>Expected Users</label>
                    <input type="number" name="users" min="1"
                      value={form.users} onChange={handleChange} required />
                  </div>
                  <div>
                    <label>Storage (GB)</label>
                    <input type="number" name="storage" min="0"
                      value={form.storage} onChange={handleChange} required />
                  </div>
                </div>

                <div className="input-row">
                  <div>
                    <label>Compute Units</label>
                    <input type="number" name="compute" min="0"
                      value={form.compute} onChange={handleChange} required />
                  </div>
                  <div>
                    <label>Bandwidth (GB)</label>
                    <input type="number" name="bandwidth" min="0"
                      value={form.bandwidth} onChange={handleChange} required />
                  </div>
                </div>

                <button className="analyze-button" type="submit" disabled={loading}>
                  {loading ? "Analyzing..." : "Generate Cloud Insights"}
                  <ArrowUpRight size={18} />
                </button>
              </form>
            </div>

            <div className="panel result-panel" id="results">
              <div className="panel-heading">
                <div className="panel-icon purple-bg"><Sparkles size={20} /></div>
                <div>
                  <h3>Your Cloud Insights</h3>
                  <p>Recommendation and cost breakdown</p>
                </div>
              </div>

              {error && <div className="error">{error}</div>}

              {!result && !loading && !error && (
                <div className="empty-state">
                  <div className="empty-icon"><Cloud size={43} /></div>
                  <h3>Insights await you</h3>
                  <p>Submit your application requirements to see your cloud recommendation here.</p>
                </div>
              )}

              {loading && (
                <div className="empty-state">
                  <div className="loader" />
                  <h3>Analyzing requirements...</h3>
                  <p>Calculating your cloud insights.</p>
                </div>
              )}

              {result && cost && (
                <div className="insights">
                  <div className="recommendation-box">
                    <span className="section-tag">RECOMMENDED MODEL</span>
                    <h2>{result.model}</h2>
                    <p>{result.reason}</p>
                    <span className="recommended-label">
                      <CheckCircle2 size={15} /> Recommended
                    </span>
                  </div>

                  <div className="price-box">
                    <span className="section-tag">ESTIMATED MONTHLY COST</span>
                    <h2>${Number(cost.monthly_total).toFixed(2)}</h2>
                    <small>Illustrative estimate · USD</small>

                    <div className="cost-line">
                      <span><Server size={15} /> Compute</span>
                      <strong>${cost.compute_cost.toFixed(2)}</strong>
                    </div>
                    <div className="cost-line">
                      <span><Database size={15} /> Storage</span>
                      <strong>${cost.storage_cost.toFixed(2)}</strong>
                    </div>
                    <div className="cost-line">
                      <span><Wifi size={15} /> Bandwidth</span>
                      <strong>${cost.bandwidth_cost.toFixed(2)}</strong>
                    </div>
                    <p className="estimate-note">{cost.note}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="model-section" id="history">
          <div className="section-heading">
            <div>
              <span className="section-tag">UNDERSTAND THE CLOUD</span>
              <h2>Explore Service Models</h2>
              <p>Three ways to build and use cloud technology.</p>
            </div>
          </div>

          <div className="model-grid">
            <div className="model-card">
              <div className="model-icon blue"><Server /></div>
              <h3>IaaS</h3>
              <p>Infrastructure as a Service</p>
              <small>Virtual machines, networking and storage with greater infrastructure control.</small>
            </div>
            <div className="model-card">
              <div className="model-icon purple"><Database /></div>
              <h3>PaaS</h3>
              <p>Platform as a Service</p>
              <small>A managed platform for building, deploying and running applications.</small>
            </div>
            <div className="model-card">
              <div className="model-icon green"><Cloud /></div>
              <h3>SaaS</h3>
              <p>Software as a Service</p>
              <small>Ready-to-use software accessed over the internet.</small>
            </div>
          </div>
        </section>

        <footer className="footer">
          <span>© 2026 CloudWise. Smart Cloud Service Advisor.</span>
          <span>Built for smarter cloud decisions.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
