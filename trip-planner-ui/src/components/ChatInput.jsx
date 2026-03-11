import { useState } from "react";
import { useEffect } from "react";

function ChatInput({ onResult, onLoading, examplePrompt }) {

  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (examplePrompt) {
      setPrompt(examplePrompt);
    }
  }, [examplePrompt]);

  const handleSubmit = async () => {

    if (!prompt) return;

    setLoading(true);
    setError(null);
    onLoading(true);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 60000);

    try {

      const response = await fetch(`${import.meta.env.VITE_API_URL}/plan-trip`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const data = await response.json();
      onResult(data);

    } catch (err) {

      if (err.name === "AbortError") {
        setError("Request timed out. The server is taking too long — please try again.");
      } else {
        setError("Something went wrong. Please try again.");
      }

      onResult(null);

    } finally {

      clearTimeout(timeout);
      setLoading(false);
      onLoading(false);

    }
  };

  return (
    <div className="mt-8 bg-white/80 backdrop-blur-md p-4 rounded-xl shadow-md">

      <div className="flex flex-col md:flex-row gap-4">

        <input
          type="text"
          placeholder="Plan a 3 day trip from Dallas to New York"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          className="flex-1 border border-slate-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400"
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full md:w-auto bg-teal-400 hover:bg-teal-500 disabled:opacity-60 disabled:cursor-not-allowed text-white px-6 py-3 rounded-md font-medium transition"
        >
          {loading ? "Generating..." : "Generate"}
        </button>

      </div>

      {error && (
        <p className="mt-3 text-sm text-red-500 text-left">
          {error}
        </p>
      )}

    </div>
  );
}

export default ChatInput;
