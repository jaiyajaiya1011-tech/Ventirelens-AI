import { useState } from "react";
import "./App.css";

type StartupIdea = {
  name: string;
  problem: string;
  solution: string;
  audience: string;
  innovation: string;
  revenue: string;
  competitors: string;
};

type Report = {
  id: string;
  idea: StartupIdea;
  score: number;
  rating: string;
  suggestions: string[];
  date: string;
  scores?: {
    marketDemand: number;
    problemSeverity: number;
    competition: number;
    innovation: number;
    revenuePotential: number;
    technicalFeasibility: number;
  };
  summary?: string;
  strengths?: string[];
  risks?: string[];
  evidenceGaps?: string[];
};

const emptyIdea: StartupIdea = {
  name: "",
  problem: "",
  solution: "",
  audience: "",
  innovation: "",
  revenue: "",
  competitors: ""
};

function App() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [idea, setIdea] = useState<StartupIdea>(emptyIdea);
  const [report, setReport] = useState<Report | null>(null);

  const [history, setHistory] = useState<Report[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("venture-history") || "[]");
    } catch {
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateField(field: keyof StartupIdea, value: string) {
    setIdea(previous => ({ ...previous, [field]: value }));
  }

  async function evaluateStartup(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          idea: idea.name,
          problem: idea.problem,
          solution: idea.solution,
          customers: idea.audience,
          innovation: idea.innovation,
          revenue: idea.revenue,
          competitors: idea.competitors
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI analysis failed.");
      }

      const result: Report = {
        id: Date.now().toString(),
        idea: { ...idea },
        score: data.overallScore,
        rating:
          data.overallScore >= 80 ? "Strong Potential" :
          data.overallScore >= 60 ? "Promising Idea" :
          data.overallScore >= 40 ? "Needs Validation" :
          "Needs Improvement",
        suggestions: data.recommendations || [],
        date: new Date().toLocaleDateString(),
        scores: {
          marketDemand: data.marketDemand,
          problemSeverity: data.problemSeverity,
          competition: data.competition,
          innovation: data.innovation,
          revenuePotential: data.revenuePotential,
          technicalFeasibility: data.technicalFeasibility
        },
        summary: data.summary,
        strengths: data.strengths,
        risks: data.risks,
        evidenceGaps: data.evidenceGaps
      };

      const updated = [result, ...history];

      setReport(result);
      setHistory(updated);
      localStorage.setItem("venture-history", JSON.stringify(updated));
      setShowForm(false);
      setActiveTab("Results");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function openNewEvaluation() {
    setIdea(emptyIdea);
    setReport(null);
    setError("");
    setShowForm(true);
    setActiveTab("Evaluate");
  }

  function openHistoryItem(item: Report) {
    setReport(item);
    setShowForm(false);
    setActiveTab("Results");
  }

  const averageScore = history.length
    ? Math.round(history.reduce((sum, item) => sum + item.score, 0) / history.length)
    : 0;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">V</div>
          <div>
            <h2>VentureLens</h2>
            <span>AI INTELLIGENCE</span>
          </div>
        </div>

        <div className="menu-label">WORKSPACE</div>

        {[
          ["Overview", "◫"],
          ["Evaluate", "✦"],
          ["Results", "◉"],
          ["History", "◷"]
        ].map(([name, symbol]) => (
          <button
            key={name}
            className={`nav-item ${activeTab === name ? "active" : ""}`}
            onClick={() => {
              setActiveTab(name);
              setShowForm(name === "Evaluate");
            }}
          >
            <span>{symbol}</span>
            {name}
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="ai-status">
            <span className="status-dot"></span>
            Gemini AI engine
          </div>
          <div className="profile">
            <div className="avatar">VL</div>
            <div>
              <strong>Startup Explorer</strong>
              <small>Free workspace</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">WORKSPACE / {activeTab.toUpperCase()}</span>
            <h1>{activeTab === "Overview" ? "Startup Intelligence" : activeTab}</h1>
          </div>
          <button className="primary-btn" onClick={openNewEvaluation}>
            + New Evaluation
          </button>
        </header>

        {activeTab === "Overview" && (
          <>
            <section className="welcome">
              <div>
                <span className="eyebrow">YOUR BUSINESS RESEARCH COPILOT</span>
                <h2>Turn bold ideas into<br />smarter business decisions.</h2>
                <p>
                  Analyze startup concepts, identify opportunities and
                  discover what your business idea needs next.
                </p>
                <button className="light-btn" onClick={openNewEvaluation}>
                  Evaluate an idea →
                </button>
              </div>
              <div className="welcome-art">
                <div className="orbit orbit-one"></div>
                <div className="orbit orbit-two"></div>
                <div className="center-symbol">✦</div>
                <span className="floating-tag">AI INSIGHTS</span>
                <span className="floating-tag tag-two">SMART ANALYSIS</span>
              </div>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <span>Total Evaluations</span>
                <strong>{history.length}</strong>
                <small>Ideas analyzed</small>
              </div>
              <div className="stat-card">
                <span>Average Score</span>
                <strong>{averageScore}<small>/100</small></strong>
                <small>Across your evaluations</small>
              </div>
              <div className="stat-card">
                <span>Strong Ideas</span>
                <strong>{history.filter(item => item.score >= 80).length}</strong>
                <small>Scores of 80 or above</small>
              </div>
            </section>

            <section className="content-grid">
              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recent Evaluations</h3>
                    <p>Your latest startup analysis</p>
                  </div>
                  <button className="text-btn" onClick={() => setActiveTab("History")}>
                    View all →
                  </button>
                </div>

                {history.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">✦</div>
                    <h3>No evaluations yet</h3>
                    <p>Your startup analysis reports will appear here.</p>
                    <button className="primary-btn" onClick={openNewEvaluation}>
                      Evaluate your first idea
                    </button>
                  </div>
                ) : history.slice(0, 4).map(item => (
                  <button
                    className="history-row"
                    key={item.id}
                    onClick={() => openHistoryItem(item)}
                  >
                    <div className="idea-avatar">✦</div>
                    <div className="idea-info">
                      <strong>{item.idea.name}</strong>
                      <small>{item.date} · {item.rating}</small>
                    </div>
                    <strong className="score-text">{item.score}/100</strong>
                  </button>
                ))}
              </div>

              <div className="panel insight-panel">
                <span className="eyebrow">HOW IT WORKS</span>
                <h3>From idea to insight.</h3>
                <div className="step">
                  <span>01</span>
                  <div><strong>Submit your idea</strong><small>Describe your business concept.</small></div>
                </div>
                <div className="step">
                  <span>02</span>
                  <div><strong>Gemini AI analysis</strong><small>Review six evaluation dimensions.</small></div>
                </div>
                <div className="step">
                  <span>03</span>
                  <div><strong>Discover next steps</strong><small>Get actionable suggestions.</small></div>
                </div>
              </div>
            </section>
          </>
        )}

        {activeTab === "Evaluate" && (
          <section className="panel form-panel">
            <div className="panel-heading">
              <div>
                <span className="eyebrow">STARTUP ASSESSMENT</span>
                <h2>Tell us about your idea.</h2>
                <p>Provide details to generate your AI evaluation.</p>
              </div>
              <span className="form-icon">✦</span>
            </div>

            {showForm && (
              <form onSubmit={evaluateStartup}>
                <label>Startup name *</label>
                <input required value={idea.name} onChange={e => updateField("name", e.target.value)} placeholder="e.g. SmartEdu" />

                <label>What problem are you solving? *</label>
                <textarea required value={idea.problem} onChange={e => updateField("problem", e.target.value)} placeholder="Describe the real-world problem..." />

                <label>Describe your solution *</label>
                <textarea required value={idea.solution} onChange={e => updateField("solution", e.target.value)} placeholder="How will your product solve this problem?" />

                <label>Who are your target customers? *</label>
                <input required value={idea.audience} onChange={e => updateField("audience", e.target.value)} placeholder="e.g. College students, small businesses..." />

                <label>What makes your idea innovative? *</label>
                <textarea required value={idea.innovation} onChange={e => updateField("innovation", e.target.value)} placeholder="Describe your unique features..." />

                <label>How will you generate revenue? *</label>
                <textarea required value={idea.revenue} onChange={e => updateField("revenue", e.target.value)} placeholder="e.g. Subscription, product sales, commission..." />

                <label>Who are your competitors? (Optional)</label>
                <input value={idea.competitors} onChange={e => updateField("competitors", e.target.value)} placeholder="List competitors or alternative solutions" />

                {error && <p role="alert" style={{ color: "crimson" }}>{error}</p>}

                <button className="primary-btn submit-btn" type="submit" disabled={loading}>
                  {loading ? "✦ Gemini AI is analyzing..." : "✦ Evaluate Startup Idea"}
                </button>
              </form>
            )}
          </section>
        )}

        {activeTab === "Results" && (
          <section className="panel result-panel">
            {report ? (
              <>
                <span className="eyebrow">GEMINI AI EVALUATION REPORT</span>
                <h2>{report.idea.name}</h2>
                <div className="result-score">
                  <strong>{report.score}</strong><span>/100</span>
                </div>
                <h3>{report.rating}</h3>
                <p className="result-description">
                  {report.summary || "Preliminary AI assessment based on the information provided. This is not verified market research or proof of customer demand."}
                </p>

                {report.scores && (
                  <div className="suggestion-box">
                    <h3>Evaluation dimensions</h3>
                    <p>Market demand: {report.scores.marketDemand}/25</p>
                    <p>Problem severity: {report.scores.problemSeverity}/15</p>
                    <p>Competition: {report.scores.competition}/15</p>
                    <p>Innovation: {report.scores.innovation}/15</p>
                    <p>Revenue potential: {report.scores.revenuePotential}/15</p>
                    <p>Technical feasibility: {report.scores.technicalFeasibility}/15</p>
                  </div>
                )}

                {report.strengths?.length ? (
                  <div className="suggestion-box">
                    <h3>Strengths</h3>
                    {report.strengths.map((item, index) => <p key={index}>✓ {item}</p>)}
                  </div>
                ) : null}

                {report.risks?.length ? (
                  <div className="suggestion-box">
                    <h3>Risks</h3>
                    {report.risks.map((item, index) => <p key={index}>• {item}</p>)}
                  </div>
                ) : null}

                {report.evidenceGaps?.length ? (
                  <div className="suggestion-box">
                    <h3>Evidence gaps — research still needed</h3>
                    {report.evidenceGaps.map((item, index) => <p key={index}>• {item}</p>)}
                  </div>
                ) : null}

                <div className="suggestion-box">
                  <h3>✦ Improvement recommendations</h3>
                  {report.suggestions.map((suggestion, index) => (
                    <p key={index}>✓ {suggestion}</p>
                  ))}
                </div>

                <button className="primary-btn" onClick={openNewEvaluation}>Evaluate another idea</button>
              </>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">◉</div>
                <h3>No report selected</h3>
                <p>Submit a startup idea to see its evaluation.</p>
                <button className="primary-btn" onClick={openNewEvaluation}>Start evaluation</button>
              </div>
            )}
          </section>
        )}

        {activeTab === "History" && (
          <section className="panel">
            <div className="panel-heading">
              <div>
                <h2>Evaluation History</h2>
                <p>Explore your previously analyzed startup ideas.</p>
              </div>
            </div>
            {history.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">◷</div>
                <h3>Your history is empty</h3>
                <p>Start by evaluating your first startup idea.</p>
                <button className="primary-btn" onClick={openNewEvaluation}>New evaluation</button>
              </div>
            ) : history.map(item => (
              <button
                key={item.id}
                className="history-row"
                onClick={() => openHistoryItem(item)}
              >
                <div className="idea-avatar">✦</div>
                <div className="idea-info">
                  <strong>{item.idea.name}</strong>
                  <small>{item.date} · {item.rating}</small>
                </div>
                <strong className="score-text">{item.score}/100</strong>
              </button>
            ))}
          </section>
        )}

        <footer>
          <span>© 2026 VentureLens AI</span>
          <span>Intelligence for bold ideas ✦</span>
        </footer>
      </main>
    </div>
  );
}

export default App;