import { useState } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import StudyPlanPage from "./pages/StudyPlanPage";
import "./App.css";

export default function App() {
  const [dark, setDark] = useState(true);

  return (
    <BrowserRouter basename="/aws-mla-c01">
      <div className={`app ${dark ? "dark" : "light"}`}>
        <nav className="navbar">
          <div className="nav-brand">
            <span className="nav-logo">AWS</span>
            <span className="nav-title">MLA-C01 Prep</span>
          </div>
          <div className="nav-links">
            <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              Overview
            </NavLink>
            <NavLink to="/study-plan" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              Study Plan
            </NavLink>
            <NavLink to="/quiz" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              Practice Quiz
            </NavLink>
            <button className="theme-toggle" onClick={() => setDark((d) => !d)} aria-label="Toggle theme">
              {dark ? "☀️" : "🌙"}
            </button>
          </div>
        </nav>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/study-plan" element={<StudyPlanPage />} />
            <Route path="/quiz" element={<Quiz />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
