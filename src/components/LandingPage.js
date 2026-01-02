import React, { useState } from "react";
import "./LandingPage.css";
import {
  FaPuzzlePiece,
  FaThLarge,
  FaPenFancy,
  FaProjectDiagram,
  FaSearch,
  FaBook,
  FaBolt,
  FaBrain,
  FaPaintBrush,
  FaKey,
  FaCloud,
  FaStar,
  FaBars,
  FaTimes
} from "react-icons/fa";

export default function LandingPage({ onStart }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const puzzleTypes = [
    {
      name: "Sudoku",
      icon: <FaThLarge />,
      desc: "Classic 9×9 grids with multiple difficulty levels.",
    },
    {
      name: "Crossword",
      icon: <FaPenFancy />,
      desc: "AI-generated clues with perfect intersections.",
    },
    {
      name: "Maze",
      icon: <FaProjectDiagram />,
      desc: "Algorithm-based mazes with solutions.",
    },
    {
      name: "Word Search",
      icon: <FaSearch />,
      desc: "Hidden themed words in all directions.",
    },
  ];

  const advancedFeatures = [
    { icon: <FaBook />, title: "KDP-Ready PDFs", desc: "Perfect trim, bleed & margins." },
    { icon: <FaBolt />, title: "Bulk Generation", desc: "Generate hundreds instantly." },
    { icon: <FaBrain />, title: "AI Difficulty", desc: "Smartly balanced puzzles." },
    { icon: <FaPaintBrush />, title: "Custom Branding", desc: "Fonts, colors & covers." },
    { icon: <FaKey />, title: "Answer Keys", desc: "Auto-generated solutions." },
    { icon: <FaCloud />, title: "Cloud Access", desc: "Access anywhere." },
  ];

  return (
    <div className="landing-container">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="logo">
          <FaPuzzlePiece />
          PuzzleFactory<span>.ai</span>
        </div>

        <button className="menu-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <nav className={`nav-links ${isMenuOpen ? "open" : ""}`}>
          <a href="#features" onClick={toggleMenu}>Features</a>
          <a href="#advanced" onClick={toggleMenu}>Advanced</a>
          <a href="#pricing" onClick={toggleMenu}>Pricing</a>
          <button className="btn-primary small" onClick={onStart}>
            Launch App
          </button>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-text">
          <span className="badge">AI Powered Puzzle Studio</span>
          <h1>
            Build <span>Publish-Ready</span><br />Puzzle Books Fast
          </h1>
          <p>
            Create professional puzzle books for Amazon KDP, classrooms,
            and printable PDFs in minutes.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary" onClick={onStart}>Start Free</button>
            <button className="btn-secondary">View Demo</button>
          </div>
        </div>

        <div className="hero-card">
          <FaBook size={48} className="hero-icon" />
          <h3>AI Puzzle Book</h3>
          <span>Volume 1</span>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat-item"><strong>1M+</strong><span>Puzzles</span></div>
        <div className="stat-item"><strong>50K+</strong><span>Books</span></div>
        <div className="stat-item"><strong>4.9★</strong><span>Rating</span></div>
      </section>

      {/* FEATURES */}
      <section id="features" className="section">
        <h2>Core Puzzle Types</h2>
        <p className="subtitle">Everything you need for puzzle publishing</p>

        <div className="grid">
          {puzzleTypes.map(p => (
            <div className="card" key={p.name}>
              <div className="icon">{p.icon}</div>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ADVANCED */}
      <section id="advanced" className="section alt">
        <h2>Advanced Publisher Features</h2>
        <div className="grid">
          {advancedFeatures.map((f, i) => (
            <div className="card" key={i}>
              <div className="icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <h2>Creators Love PuzzleFactory</h2>
        <div className="grid">
          {[1, 2, 3].map(i => (
            <div className="testimonial" key={i}>
              <div className="stars">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
              <p>
                {i === 1 && "Published 12 books in 30 days."}
                {i === 2 && "Perfect for teachers."}
                {i === 3 && "Saved hundreds of hours."}
              </p>
              <span>Verified Creator</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="cta-content">
          <h2>Start Creating Today</h2>
          <p>No credit card required</p>
          <button className="btn-primary" onClick={onStart}>
            Launch PuzzleFactory
          </button>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="section">
        <h2>Simple Pricing</h2>
        <div className="pricing-grid">
          <div className="price-card">
            <h3>Hobby</h3>
            <div className="price">$0<span>/mo</span></div>
            <ul>
              <li>5 puzzles</li>
              <li>Basic PDF</li>
              <li>Limited themes</li>
            </ul>
            <button className="btn-secondary">Free</button>
          </div>

          <div className="price-card featured">
            <span className="tag">Most Popular</span>
            <h3>Publisher Pro</h3>
            <div className="price">$19<span>/mo</span></div>
            <ul>
              <li>Unlimited puzzles</li>
              <li>Commercial use</li>
              <li>Bulk export</li>
              <li>Premium covers</li>
            </ul>
            <button className="btn-primary">Upgrade</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <FaPuzzlePiece /> PuzzleFactory.ai © 2026
        </div>
      </footer>
    </div>
  );
}