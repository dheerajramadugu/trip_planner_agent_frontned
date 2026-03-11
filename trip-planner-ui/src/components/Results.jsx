import { FaPlane, FaHotel, FaRoute } from "react-icons/fa";
import { MdRestaurant } from "react-icons/md";

function Results({ data }) {

  const formatTime = (time) => {
    return new Date(time).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="mt-8 md:mt-12 space-y-8 md:space-y-12 text-left">

      {/* Trip Header */}
      <div className="bg-white/80 backdrop-blur-md p-4 md:p-6 rounded-xl shadow-sm border border-slate-100">

        <h2 className="text-xl md:text-2xl font-bold text-slate-900">
          {data.origin} → {data.destination}
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          AI Generated Trip Plan
        </p>

      </div>

      {/* Itinerary */}
      <div>

        <h3 className="text-lg md:text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <FaRoute className="text-teal-500" />
          Itinerary
        </h3>

        <div className="space-y-4">

          {Object.entries(data.itinerary || {}).map(([day, text]) => (

            <div
              key={day}
              className="bg-white p-4 md:p-5 rounded-lg shadow-sm border border-slate-100 transition hover:shadow-md"
            >

              <p className="font-semibold capitalize mb-2 text-slate-800">
                {day}
              </p>

              <p className="text-slate-600 text-sm leading-relaxed">
                {text}
              </p>

            </div>

          ))}

        </div>

      </div>

      {/* Flights */}
      <div>

        <h3 className="text-lg md:text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <FaPlane className="text-teal-500" />
          Flights
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {data.flights?.map((flight, i) => (

            <div
              key={i}
              className="bg-white p-4 md:p-5 rounded-lg shadow-sm border border-slate-100 transition hover:shadow-md"
            >

              <p className="font-semibold text-slate-800">
                {flight.airline}
              </p>

              <p className="text-sm text-slate-500 mt-1">
                Flight {flight.flight_number}
              </p>

              <div className="mt-3 text-sm text-slate-600 space-y-1">

                <p>
                  Departure: {formatTime(flight.departure)}
                </p>

                <p>
                  Arrival: {formatTime(flight.arrival)}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* Hotels */}
      <div>

        <h3 className="text-lg md:text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <FaHotel className="text-teal-500" />
          Hotels
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {data.hotels?.map((hotel, i) => (

            <div
              key={i}
              className="bg-white p-4 md:p-5 rounded-lg shadow-sm border border-slate-100 transition hover:shadow-md"
            >

              <p className="font-semibold text-slate-800">
                {hotel.name}
              </p>

              <p className="text-sm text-slate-500 mt-1">
                {hotel.address || "Address not available"}
              </p>

            </div>

          ))}

        </div>

      </div>

      {/* Restaurants */}
      <div>

        <h3 className="text-lg md:text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <MdRestaurant className="text-teal-500" />
          Restaurants
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {data.restaurants?.map((restaurant, i) => (

            <div
              key={i}
              className="bg-white p-4 md:p-5 rounded-lg shadow-sm border border-slate-100 transition hover:shadow-md"
            >

              <p className="font-semibold text-slate-800">
                {restaurant.name}
              </p>

              <p className="text-sm text-slate-500 mt-1">
                {restaurant.cuisine?.replace(/;/g, ", ")}
              </p>

              <p className="text-sm text-slate-500">
                {restaurant.address || "Address not available"}
              </p>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Results;