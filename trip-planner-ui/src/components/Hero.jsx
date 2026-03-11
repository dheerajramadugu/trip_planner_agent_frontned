import heroImage from "../assets/hero-bg.png";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();
  return (
    <section className="relative w-full min-h-screen overflow-hidden">

      {/* Background Image */}
      <img
        src={heroImage}
        alt="Travel background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent"></div>

      {/* Hero Content */}
      <div className="relative z-10 flex items-center justify-center md:justify-start h-screen px-4 md:px-12">

        <div className="max-w-md md:max-w-lg text-white text-center md:text-left">

          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Your Journey
            <br />
            Begins Here
          </h1>

          <p className="mt-4 text-sm md:text-lg text-white/90">
            Plan flights, hotels and restaurants with one AI prompt.
          </p>

          <div className="flex justify-center md:justify-start">
            <button
              onClick={() => navigate("/planner")}
              className="mt-6 bg-teal-400 hover:bg-teal-500 text-white px-6 py-3 rounded-md text-sm md:text-base font-medium transition"
            >
              Start Trip
            </button>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;