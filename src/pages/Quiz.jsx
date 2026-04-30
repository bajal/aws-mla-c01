import { useState, useCallback } from "react";
import { quizQuestions } from "../data/quizData";

const DOMAIN_COLORS = {
  "Data Preparation for ML": "#4F46E5",
  "ML Model Development": "#7C3AED",
  "Deployment and Orchestration": "#059669",
  "Monitoring, Maintenance, and Security": "#DC2626",
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Quiz() {
  const [questions, setQuestions] = useState(() => shuffle(quizQuestions));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [quizDone, setQuizDone] = useState(false);
  const [filter, setFilter] = useState("All");
  const [reviewMode, setReviewMode] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);

  const domains = ["All", ...new Set(quizQuestions.map((q) => q.domain))];

  const filteredQuestions = filter === "All" ? questions : questions.filter((q) => q.domain === filter);

  const q = reviewMode ? filteredQuestions[reviewIndex] : filteredQuestions[current];
  const totalQ = filteredQuestions.length;
  const answered = Object.keys(answers).filter((id) =>
    filteredQuestions.some((q) => String(q.id) === id)
  ).length;
  const correct = Object.entries(answers).filter(([id, ans]) => {
    const question = filteredQuestions.find((q) => String(q.id) === id);
    return question && ans === question.correct;
  }).length;

  const handleSelect = (idx) => {
    if (submitted) return;
    setSelected(idx);
  };

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    setAnswers((prev) => ({ ...prev, [q.id]: selected }));
  };

  const handleNext = () => {
    if (current + 1 >= totalQ) {
      setQuizDone(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setSubmitted(false);
    }
  };

  const handleRestart = useCallback(() => {
    setQuestions(shuffle(quizQuestions));
    setCurrent(0);
    setSelected(null);
    setSubmitted(false);
    setAnswers({});
    setQuizDone(false);
    setReviewMode(false);
    setReviewIndex(0);
    setFilter("All");
  }, []);

  const handleFilterChange = (f) => {
    setFilter(f);
    setCurrent(0);
    setSelected(null);
    setSubmitted(false);
    setQuizDone(false);
  };

  const enterReview = () => {
    setReviewMode(true);
    setReviewIndex(0);
  };

  const score = totalQ > 0 ? Math.round((correct / totalQ) * 100) : 0;

  const getOptionClass = (idx) => {
    if (!submitted) {
      return selected === idx ? "option selected" : "option";
    }
    if (idx === q.correct) return "option correct";
    if (idx === selected && selected !== q.correct) return "option incorrect";
    return "option";
  };

  if (quizDone && !reviewMode) {
    return (
      <div className="quiz-result">
        <div className="result-card">
          <div className={`result-score ${score >= 72 ? "pass" : "fail"}`}>
            <div className="score-circle">
              <span className="score-number">{score}%</span>
              <span className="score-label">{score >= 72 ? "PASS" : "FAIL"}</span>
            </div>
          </div>
          <h2 className="result-title">
            {score >= 72 ? "Great job!" : "Keep studying!"}
          </h2>
          <p className="result-subtitle">
            You answered {correct} out of {totalQ} questions correctly.
            {score >= 72
              ? " You're on track for the MLA-C01 exam!"
              : " The passing score is approximately 72%. Review the explanations and try again."}
          </p>

          <div className="result-breakdown">
            {["Data Preparation for ML", "ML Model Development", "Deployment and Orchestration", "Monitoring, Maintenance, and Security"].map((domain) => {
              const domainQs = filteredQuestions.filter((q) => q.domain === domain);
              const domainCorrect = domainQs.filter((q) => answers[q.id] === q.correct).length;
              const pct = domainQs.length > 0 ? Math.round((domainCorrect / domainQs.length) * 100) : 0;
              const color = DOMAIN_COLORS[domain];
              return (
                <div key={domain} className="breakdown-row">
                  <span className="breakdown-domain" style={{ color }}>{domain}</span>
                  <div className="breakdown-bar-track">
                    <div
                      className="breakdown-bar-fill"
                      style={{ width: `${pct}%`, backgroundColor: color }}
                    />
                  </div>
                  <span className="breakdown-pct">{domainCorrect}/{domainQs.length}</span>
                </div>
              );
            })}
          </div>

          <div className="result-actions">
            <button className="btn-primary" onClick={enterReview}>
              Review All Questions
            </button>
            <button className="btn-secondary" onClick={handleRestart}>
              Restart Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!q) {
    return (
      <div className="quiz-empty">
        <p>No questions available for this filter.</p>
        <button className="btn-primary" onClick={() => handleFilterChange("All")}>Show All</button>
      </div>
    );
  }

  const currentAnswer = reviewMode ? answers[q.id] : selected;
  const isReviewSubmitted = reviewMode && answers[q.id] !== undefined;

  return (
    <div className="quiz">
      <div className="quiz-header">
        <div className="quiz-filters">
          {domains.map((d) => (
            <button
              key={d}
              className={`filter-btn ${filter === d ? "active" : ""}`}
              onClick={() => !reviewMode && handleFilterChange(d)}
              disabled={reviewMode}
            >
              {d === "All" ? "All Domains" : d.split(" ").slice(0, 2).join(" ")}
            </button>
          ))}
        </div>

        <div className="quiz-progress">
          <div className="progress-text">
            {reviewMode ? `Review: ${reviewIndex + 1}` : `Question ${current + 1}`} / {totalQ}
            {!reviewMode && answered > 0 && (
              <span className="progress-score"> · {correct}/{answered} correct</span>
            )}
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${((reviewMode ? reviewIndex + 1 : current + 1) / totalQ) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      <div className="question-card">
        <div
          className="question-domain"
          style={{ color: DOMAIN_COLORS[q.domain] || "#4F46E5" }}
        >
          {q.domain}
        </div>

        <h2 className="question-text">{q.question}</h2>

        <div className="options">
          {q.options.map((opt, idx) => {
            let cls = "option";
            const ans = reviewMode ? answers[q.id] : selected;
            if (isReviewSubmitted || submitted) {
              if (idx === q.correct) cls = "option correct";
              else if (idx === ans && ans !== q.correct) cls = "option incorrect";
            } else if (ans === idx) {
              cls = "option selected";
            }

            return (
              <button
                key={idx}
                className={cls}
                onClick={() => !isReviewSubmitted && handleSelect(idx)}
                disabled={isReviewSubmitted || submitted}
              >
                <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                <span className="option-text">{opt}</span>
                {(isReviewSubmitted || submitted) && idx === q.correct && (
                  <span className="option-icon">✓</span>
                )}
                {(isReviewSubmitted || submitted) && idx === ans && ans !== q.correct && (
                  <span className="option-icon">✗</span>
                )}
              </button>
            );
          })}
        </div>

        {(submitted || isReviewSubmitted) && (
          <div className={`explanation ${currentAnswer === q.correct || answers[q.id] === q.correct ? "explanation-correct" : "explanation-incorrect"}`}>
            <div className="explanation-header">
              {(currentAnswer === q.correct || answers[q.id] === q.correct) ? "✓ Correct!" : "✗ Incorrect"}
              <span className="explanation-label"> — Explanation</span>
            </div>
            <p className="explanation-text">{q.explanation}</p>
          </div>
        )}

        <div className="question-actions">
          {!submitted && !reviewMode && (
            <button
              className="btn-primary"
              onClick={handleSubmit}
              disabled={selected === null}
            >
              Submit Answer
            </button>
          )}

          {submitted && !reviewMode && (
            <button className="btn-primary" onClick={handleNext}>
              {current + 1 >= totalQ ? "See Results" : "Next Question →"}
            </button>
          )}

          {reviewMode && (
            <div className="review-nav">
              <button
                className="btn-secondary"
                onClick={() => setReviewIndex((i) => Math.max(0, i - 1))}
                disabled={reviewIndex === 0}
              >
                ← Previous
              </button>
              {reviewIndex + 1 < totalQ ? (
                <button
                  className="btn-primary"
                  onClick={() => setReviewIndex((i) => i + 1)}
                >
                  Next →
                </button>
              ) : (
                <button className="btn-primary" onClick={handleRestart}>
                  Restart Quiz
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
