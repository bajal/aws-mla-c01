import { useState } from "react";
import { Link } from "react-router-dom";
import { studyPlan } from "../data/quizData";

export default function Home() {
  const [expandedDomain, setExpandedDomain] = useState(null);
  const [expandedTopic, setExpandedTopic] = useState(null);

  const totalHours = studyPlan.reduce((sum, d) => sum + d.estimatedHours, 0);

  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-badge">AWS Certified</div>
        <h1 className="hero-title">Machine Learning Engineer – Associate</h1>
        <p className="hero-subtitle">MLA-C01 Exam Preparation Guide</p>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">4</span>
            <span className="stat-label">Domains</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-number">{totalHours}h</span>
            <span className="stat-label">Study Time</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-number">25+</span>
            <span className="stat-label">Practice Questions</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-number">65%</span>
            <span className="stat-label">Passing Score</span>
          </div>
        </div>
        <Link to="/quiz" className="cta-button">
          Start Practice Quiz →
        </Link>
      </div>

      <div className="domain-weights">
        <h2 className="section-title">Exam Domain Weights</h2>
        <div className="weight-bars">
          {studyPlan.map((domain) => (
            <div key={domain.domain} className="weight-row">
              <span className="weight-label" style={{ color: domain.color }}>
                {domain.icon} {domain.domain}: {domain.title}
              </span>
              <div className="weight-bar-track">
                <div
                  className="weight-bar-fill"
                  style={{
                    width: domain.weight,
                    backgroundColor: domain.color,
                  }}
                />
              </div>
              <span className="weight-pct">{domain.weight}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="study-plan">
        <h2 className="section-title">Study Plan</h2>
        <p className="section-subtitle">
          Click a domain to expand topics. Click a topic to see subtopics and key services.
        </p>

        <div className="domains">
          {studyPlan.map((domain, di) => (
            <div
              key={domain.domain}
              className={`domain-card ${expandedDomain === di ? "expanded" : ""}`}
              style={{ "--domain-color": domain.color }}
            >
              <button
                className="domain-header"
                onClick={() => setExpandedDomain(expandedDomain === di ? null : di)}
              >
                <div className="domain-header-left">
                  <span className="domain-icon">{domain.icon}</span>
                  <div>
                    <div className="domain-label">{domain.domain}</div>
                    <div className="domain-name">{domain.title}</div>
                  </div>
                </div>
                <div className="domain-header-right">
                  <span className="domain-weight" style={{ backgroundColor: domain.color }}>
                    {domain.weight}
                  </span>
                  <span className="domain-hours">{domain.estimatedHours}h</span>
                  <span className="chevron">{expandedDomain === di ? "▲" : "▼"}</span>
                </div>
              </button>

              {expandedDomain === di && (
                <div className="domain-topics">
                  {domain.topics.map((topic, ti) => {
                    const key = `${di}-${ti}`;
                    return (
                      <div key={topic.name} className="topic-item">
                        <button
                          className="topic-header"
                          onClick={() => setExpandedTopic(expandedTopic === key ? null : key)}
                        >
                          <span className="topic-bullet" style={{ backgroundColor: domain.color }} />
                          <span className="topic-name">{topic.name}</span>
                          <span className="topic-chevron">{expandedTopic === key ? "−" : "+"}</span>
                        </button>
                        {expandedTopic === key && (
                          <div className="subtopics">
                            <ul className="subtopic-list">
                              {topic.subtopics.map((sub) => (
                                <li key={sub}>{sub}</li>
                              ))}
                            </ul>
                            <div className="services-row">
                              <span className="services-label">Key Services:</span>
                              {topic.services.map((svc) => (
                                <span
                                  key={svc}
                                  className="service-badge"
                                  style={{ borderColor: domain.color, color: domain.color }}
                                >
                                  {svc}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="exam-tips">
        <h2 className="section-title">Exam Tips</h2>
        <div className="tips-grid">
          {[
            {
              icon: "🎯",
              title: "Focus on 'MOST appropriate'",
              text: "Exam questions often list multiple valid answers. Choose the one that best fits all constraints (latency, cost, scale, managed vs self-managed).",
            },
            {
              icon: "💰",
              title: "Cost optimization is key",
              text: "Know when to use Spot Training, Serverless Inference, Batch Transform, Multi-Model Endpoints, and Managed Spot over on-demand.",
            },
            {
              icon: "🔐",
              title: "Security patterns matter",
              text: "IAM execution roles (not credentials), VPC with network isolation, VPC endpoints for private connectivity, KMS for encryption.",
            },
            {
              icon: "🔄",
              title: "Know the MLOps lifecycle",
              text: "Understand the full pipeline: data → features → training → evaluation → registry → deploy → monitor → retrain.",
            },
            {
              icon: "📊",
              title: "Pick the right metric",
              text: "Imbalanced classes → use AUC-PR / F1, not accuracy. Ranking → use NDCG. Regression → RMSE vs MAE (outlier sensitivity).",
            },
            {
              icon: "⚡",
              title: "Match service to use case",
              text: "Real-time <100ms → RT endpoint. Batch → Batch Transform. Large payload/async → Async Inference. Sporadic → Serverless.",
            },
          ].map((tip) => (
            <div key={tip.title} className="tip-card">
              <div className="tip-icon">{tip.icon}</div>
              <h3 className="tip-title">{tip.title}</h3>
              <p className="tip-text">{tip.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="cta-section">
        <h2>Ready to test your knowledge?</h2>
        <p>25 exam-style questions with detailed explanations</p>
        <Link to="/quiz" className="cta-button large">
          Start Practice Quiz →
        </Link>
      </div>
    </div>
  );
}
