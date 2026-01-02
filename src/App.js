import React, { useState } from "react";
import LandingPage from "./components/LandingPage";
import PuzzleForm from "./components/PuzzleForm";
import "./App.css"; // Ensure you have basic container styling here

function App() {
  // State to toggle between Landing Page and Generator App
  const [showApp, setShowApp] = useState(false);
  
  // State for puzzle data and PDF links
  const [puzzles, setPuzzles] = useState([]);
  const [pdfUrl, setPdfUrl] = useState("");

  const handleDownload = () => {
    if (!pdfUrl) return;

    // Direct download logic for the generated PDF
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "ai_puzzle_book.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  // Function to enter the generator app
  const startGenerating = () => {
    setShowApp(true);
    window.scrollTo(0, 0); // Scroll to top when app opens
  };

  return (
    <div className="main-wrapper">
      {!showApp ? (
        /* --- VIEW 1: LANDING PAGE --- */
        <LandingPage onStart={startGenerating} />
      ) : (
        /* --- VIEW 2: THE GENERATOR APP --- */
        <div className="container app-interface">
          <header className="app-header">
            <button className="back-btn" onClick={() => setShowApp(false)}>
              ← Back to Home
            </button>
            <h1>Puzzle Generator Dashboard</h1>
          </header>

          <main>
            {/* Form triggers API and updates states */}
            <PuzzleForm 
              onPuzzles={setPuzzles} 
              onPdf={setPdfUrl} 
            />

            {/* Download Action Section */}
            {pdfUrl && (
              <div className="download-section">
                <div className="success-card">
                  <h3>✨ Your Book is Ready!</h3>
                  <p>The AI has finished generating your custom PDF.</p>
                  <button className="download-btn" onClick={handleDownload}>
                    📥 Download PDF
                  </button>
                </div>
              </div>
            )}
          </main>
          
          <footer className="app-footer">
            <p>Ready for KDP Publishing (8.5" x 11")</p>
          </footer>
        </div>
      )}
    </div>
  );
}

export default App;