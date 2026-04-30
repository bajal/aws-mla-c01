import { useState } from "react";
import { studyDays } from "../data/studyPlanDays";
import { dayExtras } from "../data/studyPlanExtras";
import { diagramByDay } from "../components/Diagrams";

export default function StudyPlanPage() {
  const [activeDay, setActiveDay] = useState(1);
  const [expandedTopic, setExpandedTopic] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState({});

  const base = studyDays.find((d) => d.day === activeDay);
  const extras = dayExtras[activeDay] || {};
  const allQuestions = [...(base.questions || []), ...(extras.additionalQuestions || [])];
  const DiagramComponent = diagramByDay[activeDay] || null;

  const totalHours = studyDays.reduce((s, d) => s + d.hours, 0);

  const handleSelect = (qid, optIdx) => {
    if (submitted[qid]) return;
    setAnswers((prev) => ({ ...prev, [qid]: optIdx }));
  };

  const handleSubmit = (qid) => {
    if (answers[qid] === undefined) return;
    setSubmitted((prev) => ({ ...prev, [qid]: true }));
  };

  const goToDay = (d) => {
    setActiveDay(d);
    setExpandedTopic(null);
    window.scrollTo(0, 0);
  };

  return (
    <div className="sp-layout">
      {/* ── Sidebar ── */}
      <aside className="sp-sidebar">
        <div className="sp-sidebar-header">
          <div className="sp-sidebar-title">17-Day Study Plan</div>
          <div className="sp-sidebar-meta">{totalHours}h total · 2h+ daily</div>
        </div>
        <nav className="sp-day-list">
          {studyDays.map((d) => (
            <button
              key={d.day}
              className={`sp-day-btn ${activeDay === d.day ? "active" : ""}`}
              style={{ "--dc": d.domainColor }}
              onClick={() => goToDay(d.day)}
            >
              <span className="sp-day-num">Day {d.day}</span>
              <span className="sp-day-btn-title">{d.title}</span>
              <span className="sp-day-hours">{d.hours}h</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* ── Main ── */}
      <div className="sp-main">

        {/* Day header */}
        <div className="sp-day-header" style={{ borderColor: base.domainColor }}>
          <div className="sp-day-header-top">
            <span className="sp-domain-badge" style={{ backgroundColor: base.domainColor }}>
              {base.domain}
            </span>
            <span className="sp-hours-badge">{base.hours}h study time</span>
            <span className="sp-q-count-badge">{allQuestions.length} questions</span>
          </div>
          <div className="sp-day-number">Day {base.day} of 17</div>
          <h1 className="sp-day-title-main">{base.title}</h1>
          <p className="sp-day-subtitle">{base.subtitle}</p>
        </div>

        {/* ── Exam Focus ── */}
        {extras.examFocus?.length > 0 && (
          <section className="sp-section">
            <h2 className="sp-section-title sp-exam-title">
              <span className="sp-exam-icon">🎯</span> Exam Focus Areas
            </h2>
            <div className="sp-exam-focus">
              {extras.examFocus.map((point, i) => (
                <div key={i} className="sp-focus-item" style={{ "--dc": base.domainColor }}>
                  <span className="sp-focus-dot" style={{ backgroundColor: base.domainColor }} />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Objectives ── */}
        <section className="sp-section">
          <h2 className="sp-section-title">Learning Objectives</h2>
          <ul className="sp-objectives">
            {base.objectives.map((obj, i) => (
              <li key={i}>
                <span className="sp-obj-check" style={{ color: base.domainColor }}>✓</span>
                {obj}
              </li>
            ))}
          </ul>
        </section>

        {/* ── Analogy ── */}
        <section className="sp-section">
          <h2 className="sp-section-title">Core Analogy</h2>
          <div className="sp-analogy-card" style={{ borderColor: base.domainColor }}>
            <div className="sp-analogy-icon">💡</div>
            <div style={{ flex: 1 }}>
              <div className="sp-analogy-title">{base.analogy.title}</div>
              <p className="sp-analogy-body">{base.analogy.body}</p>
              <div className="sp-analogy-table">
                <div className="sp-analogy-table-header">
                  <span>AWS Concept</span><span>Analogy</span>
                </div>
                {base.analogy.breakdown.map((row, i) => (
                  <div key={i} className="sp-analogy-row">
                    <span className="sp-analogy-concept" style={{ color: base.domainColor }}>{row.concept}</span>
                    <span className="sp-analogy-maps">{row.maps_to}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Architecture Diagram ── */}
        {DiagramComponent && (
          <section className="sp-section">
            <h2 className="sp-section-title">
              <span style={{ marginRight: 6 }}>🏗️</span>Architecture Diagram
            </h2>
            <div className="sp-diagram-card">
              <DiagramComponent />
            </div>
          </section>
        )}

        {/* ── Key Concepts ── */}
        <section className="sp-section">
          <h2 className="sp-section-title">Key Concepts</h2>
          <div className="sp-topics">
            {base.topics.map((topic, i) => (
              <div key={i} className="sp-topic-card">
                <button
                  className="sp-topic-toggle"
                  onClick={() => setExpandedTopic(expandedTopic === i ? null : i)}
                >
                  <span className="sp-topic-dot" style={{ backgroundColor: base.domainColor }} />
                  <span className="sp-topic-name">{topic.name}</span>
                  <span className="sp-topic-arrow">{expandedTopic === i ? "▲" : "▼"}</span>
                </button>
                {expandedTopic === i && (
                  <div className="sp-topic-content">{topic.content}</div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ── Key Terms ── */}
        {extras.keyTerms?.length > 0 && (
          <section className="sp-section">
            <h2 className="sp-section-title">
              <span style={{ marginRight: 6 }}>📖</span>Key Terms to Know
            </h2>
            <div className="sp-terms-grid">
              {extras.keyTerms.map((kt, i) => (
                <div key={i} className="sp-term-card" style={{ "--dc": base.domainColor }}>
                  <div className="sp-term-name" style={{ color: base.domainColor }}>{kt.term}</div>
                  <div className="sp-term-def">{kt.definition}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Practice Questions ── */}
        <section className="sp-section">
          <h2 className="sp-section-title">
            Practice Questions
            <span className="sp-q-badge">{allQuestions.length}</span>
          </h2>
          <p className="sp-section-sub">Select an answer and submit to reveal the detailed explanation.</p>
          <div className="sp-questions">
            {allQuestions.map((q, qi) => {
              const isSubmitted = submitted[q.id];
              const selected = answers[q.id];
              const isCorrect = selected === q.correct;
              return (
                <div key={q.id} className={`sp-question-card ${isSubmitted ? (isCorrect ? "answered-correct" : "answered-wrong") : ""}`}>
                  <div className="sp-q-meta">
                    <span className="sp-q-num">Question {qi + 1} of {allQuestions.length}</span>
                    {isSubmitted && (
                      <span className={`sp-q-result ${isCorrect ? "correct" : "incorrect"}`}>
                        {isCorrect ? "✓ Correct" : "✗ Incorrect"}
                      </span>
                    )}
                  </div>
                  <p className="sp-q-text">{q.question}</p>
                  <div className="sp-q-options">
                    {q.options.map((opt, oi) => {
                      let cls = "sp-option";
                      if (isSubmitted) {
                        if (oi === q.correct) cls += " correct";
                        else if (oi === selected && selected !== q.correct) cls += " incorrect";
                      } else if (selected === oi) {
                        cls += " selected";
                      }
                      return (
                        <button key={oi} className={cls} onClick={() => handleSelect(q.id, oi)} disabled={isSubmitted}>
                          <span className="sp-opt-letter">{String.fromCharCode(65 + oi)}</span>
                          <span className="sp-opt-text">{opt}</span>
                          {isSubmitted && oi === q.correct && <span className="sp-opt-icon correct-icon">✓</span>}
                          {isSubmitted && oi === selected && selected !== q.correct && <span className="sp-opt-icon wrong-icon">✗</span>}
                        </button>
                      );
                    })}
                  </div>
                  {!isSubmitted && (
                    <button
                      className="sp-submit-btn"
                      style={{ backgroundColor: base.domainColor }}
                      onClick={() => handleSubmit(q.id)}
                      disabled={selected === undefined}
                    >
                      Submit Answer
                    </button>
                  )}
                  {isSubmitted && (
                    <div className={`sp-explanation ${isCorrect ? "correct" : "incorrect"}`}>
                      <div className="sp-expl-header">
                        {isCorrect ? "✓ Correct!" : "✗ Incorrect"}
                        <span className="sp-expl-label"> — Explanation</span>
                      </div>
                      <p>{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Day nav ── */}
        <div className="sp-day-nav">
          {activeDay > 1 && (
            <button className="sp-nav-btn prev" onClick={() => goToDay(activeDay - 1)}>
              ← Day {activeDay - 1}
            </button>
          )}
          {activeDay < 17 && (
            <button className="sp-nav-btn next" style={{ backgroundColor: base.domainColor }} onClick={() => goToDay(activeDay + 1)}>
              Day {activeDay + 1} →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
