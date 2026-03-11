import { useState, useRef, useEffect } from "react";
import ChatInput from "../components/ChatInput";
import Results from "../components/Results";
import bgImage from "../assets/planner-bg.png";
import TripLoader from "../components/TripLoader";

function PlannerPage() {

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [promptExample, setPromptExample] = useState("");

  const resultRef = useRef(null);

  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [result]);

  return (
    <div className="relative min-h-screen overflow-hidden">

     <img
  src={bgImage}
  className="absolute inset-0 w-full h-full object-cover opacity-90"
/>

     <div className="absolute inset-0 bg-gradient-to-b from-teal-50/80 via-white/30 to-white"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 py-20 md:py-28 text-center">

        <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
          Plan Smarter with MakeTrip
        </h1>

        <p className="mt-3 text-slate-600">
        Describe your trip, and we'll create your complete itinerary.
        </p>

        <ChatInput
  onResult={setResult}
  onLoading={setLoading}
  examplePrompt={promptExample}
/>
        <div className="mt-6">

  <p className="text-sm text-slate-500 mb-3">
    Try these prompts
  </p>

  <div className="flex flex-wrap justify-center gap-3">

    <button
      onClick={() => setPromptExample("Plan a 3 day trip from Dallas to New York")}
      className="px-4 py-2 bg-white/70 backdrop-blur border border-slate-200 rounded-full text-sm hover:bg-white transition"
    >
      Dallas → New York trip
    </button>

    <button
      onClick={() => setPromptExample("Find hotels in Chicago")}
      className="px-4 py-2 bg-white/70 backdrop-blur border border-slate-200 rounded-full text-sm hover:bg-white transition"
    >
      Hotels in Chicago
    </button>

    <button
      onClick={() => setPromptExample("Best restaurants in Seattle")}
      className="px-4 py-2 bg-white/70 backdrop-blur border border-slate-200 rounded-full text-sm hover:bg-white transition"
    >
      Restaurants in Seattle
    </button>

  </div>

</div>

        {loading && (
          <TripLoader />
        )}

        <div ref={resultRef}>
          {result && <Results data={result} />}
        </div>

      </div>

    </div>
  );
}

export default PlannerPage;