import { FaPlane } from "react-icons/fa";
import { FaGlobeAmericas } from "react-icons/fa";

function TripLoader() {
  return (
    <div className="flex flex-col items-center justify-center mt-12">

      <div className="relative w-36 h-36 flex items-center justify-center">

        {/* Globe */}
        <FaGlobeAmericas className="text-teal-500 text-7xl z-10 drop-shadow-md" />

        {/* Orbit ring */}
        <div className="absolute w-32 h-32 rounded-full border-2 border-dashed border-teal-200"></div>

        {/* Orbit animation container */}
        <div className="absolute w-32 h-32 animate-orbit">

          {/* Plane */}
          <FaPlane className="text-slate-700 text-lg absolute top-0 left-1/2 -translate-x-1/2" />

        </div>

      </div>

      <p className="mt-5 text-slate-600 font-medium text-sm tracking-wide">
        Planning your trip...
      </p>

    </div>
  );
}

export default TripLoader;