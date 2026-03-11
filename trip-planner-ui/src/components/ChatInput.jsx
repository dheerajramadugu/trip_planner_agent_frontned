import { useState  } from "react";
import { useEffect } from "react";

function ChatInput({ onResult, onLoading, examplePrompt }) {

  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

 useEffect(() => {
  if (examplePrompt) {
    setPrompt(examplePrompt);
  }
}, [examplePrompt]);

  const handleSubmit = async () => {

    if (!prompt) return;

    setLoading(true);
    onLoading(true);

    const response = await fetch(`${import.meta.env.VITE_API_URL}/plan-trip`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    const data = await response.json();

    onResult(data);

    setLoading(false);
    onLoading(false);
  };

  return (
    <div className="mt-8 bg-white/80 backdrop-blur-md p-4 rounded-xl shadow-md">

      <div className="flex flex-col md:flex-row gap-4">

        <input
          type="text"
          placeholder="Plan a 3 day trip from Dallas to New York"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="flex-1 border border-slate-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400"
        />

        <button
          onClick={handleSubmit}
          className="w-full md:w-auto bg-teal-400 hover:bg-teal-500 text-white px-6 py-3 rounded-md font-medium transition"
        >
          {loading ? "Generating..." : "Generate"}
        </button>

      </div>

    </div>
  );
}

export default ChatInput;