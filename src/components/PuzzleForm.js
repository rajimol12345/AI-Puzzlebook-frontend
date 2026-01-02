import React, { useState } from "react";
import { generateBulkPuzzleBook } from "../api";
import "./PuzzleForm.css";

export default function PuzzleForm({ onPdf }) {
  const [type, setType] = useState("wordsearch");
  const [difficulty, setDifficulty] = useState("medium");
  const [theme, setTheme] = useState("General Knowledge");
  const [quantity, setQuantity] = useState(50);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await generateBulkPuzzleBook({
        type,
        difficulty,
        theme,
        quantity,
      });

      if (onPdf && response.pdf_url) {
        onPdf(response.pdf_url);
      }

      alert(`✅ ${quantity} ${type} puzzles generated successfully`);
    } catch (err) {
      alert("❌ " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-wrapper">
      {/* TOP STATUS BAR */}
      <div className="status-banner">
        <div className="status-chip">
          <span className="pulse-dot" />
          KDP Print-Ready · 8.5” × 11”
        </div>
        <div className="status-chip">AI Engine · Llama-3</div>
      </div>

      <div className="dashboard-grid">
        {/* CONFIG PANEL */}
        <div className="config-pane">
          <header className="pane-header">
            <h2>Puzzle Architect</h2>
            <p>Design AI-generated activity books in minutes</p>
          </header>

          <form className="modern-form" onSubmit={handleSubmit}>
            <div className="field">
              <label>Puzzle Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="wordsearch">Word Search</option>
                <option value="sudoku">Sudoku</option>
                <option value="maze">Maze</option>
                <option value="crossword">Crossword</option>
              </select>
            </div>

            <div className="field">
              <label>Theme</label>
              <input
                type="text"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                disabled={type === "sudoku" || type === "maze"}
                placeholder="Space · Animals · History"
              />
              {(type === "sudoku" || type === "maze") && (
                <small className="disabled-hint">Logic puzzles don't require themes</small>
              )}
            </div>

            <div className="field-row">
              <div className="field flex-1">
                <label>Difficulty</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                >
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>

              <div className="field flex-1">
                <label>Pages</label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                />
              </div>
            </div>

            <button className="generate-btn" disabled={loading}>
              {loading ? (
                <span className="loading">
                  <span className="spinner" />
                  Generating...
                </span>
              ) : (
                `Generate ${quantity} Pages`
              )}
            </button>

            <p className="hint">✔ Answer keys included automatically</p>
          </form>
        </div>

        {/* PREVIEW PANEL */}
        <div className="preview-pane">
          <div className="preview-card">
            <span className="preview-badge">Live Preview</span>
            <div className="book">
              <div className="book-shadow" />
              <div className="book-cover">
                <p className="kdp">KDP · 8.5 × 11</p>

                <h1>{type.replace("search", "").toUpperCase()}</h1>
                <div className="divider" />

                <h3 className="theme-text">
                  {type === "sudoku" || type === "maze"
                    ? "PURE LOGIC"
                    : theme || "Untitled Theme"}
                </h3>

                <div className="pages-circle">
                  <span>{quantity}</span>
                  <small>PAGES</small>
                </div>

                <footer>
                  <p>Premium Activity Series</p>
                  <span>AI Architect Edition</span>
                </footer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}