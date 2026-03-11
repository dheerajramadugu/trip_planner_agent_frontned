import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  return (
    <nav className="absolute top-0 left-0 w-full z-20 flex items-center justify-between px-6 py-4 md:px-12">

      {/* Logo */}
      <div
        onClick={() => navigate("/")}
        className="cursor-pointer text-2xl md:text-3xl font-bold tracking-tight"
      >
        <span className="text-black">Make</span>
        <span className="text-teal-400">Trip</span>
      </div>

      {/* CTA */}
      <button
        onClick={() => navigate("/planner")}
        className="bg-teal-400 text-white px-4 py-2 rounded-md text-sm md:text-base font-medium hover:bg-teal-500 transition"
      >
        Start Trip
      </button>

    </nav>
  );
}

export default Navbar;