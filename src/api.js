// FIX: Point to the correct base URL
const API_URL = "http://localhost:8000";

/**
 * Sends a request to the FastAPI backend to generate a puzzle book PDF.
 * @param {Object} payload - { type, theme, difficulty, quantity }
 */
export async function generateBulkPuzzleBook(payload) {
    if (!payload || !payload.theme) {
        throw new Error("Missing required puzzle configuration (theme is required).");
    }

    const controller = new AbortController();
    // 10 minute timeout for AI generation
    const timeoutId = setTimeout(() => controller.abort(), 600000); 

    try {
        // FIX: The path must match the backend route: /api/generate-bulk
        const response = await fetch(`${API_URL}/api/generate-bulk`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
            signal: controller.signal
        });

        if (!response.ok) {
            let errorMessage = "Server Error";
            try {
                const errorData = await response.json();
                errorMessage = errorData?.detail || JSON.stringify(errorData);
            } catch {
                errorMessage = await response.text() || response.statusText;
            }
            throw new Error(errorMessage);
        }

        // The backend returns a JSON object: { "pdf_url": "...", "status": "success" }
        const data = await response.json();
        
        if (!data.pdf_url) {
            throw new Error("No download URL received from server.");
        }

        // We fetch the actual file from the download URL provided by the backend
        const fileResponse = await fetch(data.pdf_url);
        if (!fileResponse.ok) throw new Error("Failed to download generated PDF.");
        
        const blob = await fileResponse.blob();
        const url = window.URL.createObjectURL(blob);
        
        // Trigger the browser download
        const link = document.createElement("a");
        link.href = url;
        link.style.display = "none";
        
        const safeTheme = (payload.theme || "puzzle_book")
            .trim()
            .replace(/[^a-z0-9]/gi, "_")
            .toLowerCase();
            
        link.download = `${safeTheme}_${payload.type}_book.pdf`;

        document.body.appendChild(link);
        link.click();
        
        // Clean up
        setTimeout(() => {
            if (document.body.contains(link)) {
                document.body.removeChild(link);
            }
            window.URL.revokeObjectURL(url);
        }, 200);

        return { success: true };

    } catch (error) {
        if (error.name === "AbortError") {
            console.error("⏱ Request timed out");
            throw new Error("Generation timed out. The AI is taking too long. Try fewer puzzles.");
        }
        console.error("❌ Generation Error:", error.message);
        throw error;
    } finally {
        clearTimeout(timeoutId);
    }
}