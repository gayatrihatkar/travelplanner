import React, { useState, useEffect } from "react";
import Spinner from "./common/Spinner";

interface Trip {
  _id: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: string;
  travelStyle: string;
  itinerary?: string;
  createdAt: string;
}

interface MyTripsProps {
  currentUser: {
    _id: string;
  };
  onPlanTripClick: () => void;
}

const MyTrips: React.FC<MyTripsProps> = ({
  currentUser,
  onPlanTripClick,
}) => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!currentUser || !currentUser._id) {
      setIsLoading(false);
      return;
    }

    const loadTrips = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // ✅ CORRECT BACKEND ROUTE
        const res = await fetch(
          `http://localhost:5000/api/trips/${currentUser._id}`
        );

        if (!res.ok) {
          throw new Error("Failed to fetch trips");
        }

        const data = await res.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid trips response");
        }

        setTrips(data);
      } catch (err) {
        console.error("MY TRIPS FETCH ERROR:", err);
        setError("Failed to load your trips. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    loadTrips();
  }, [currentUser]);

  if (isLoading) return <Spinner />;

  if (error) {
    return (
      <p className="text-red-400 text-center text-lg">
        {error}
      </p>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto text-white">
      <div className="bg-black bg-opacity-50 backdrop-blur-md rounded-2xl shadow-2xl p-8 sm:p-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8">
          My Saved Trips
        </h2>

        {trips.length === 0 ? (
          <div className="text-center">
            <h3 className="text-2xl font-semibold mb-4">
              No Saved Trips Yet
            </h3>
            <p className="text-gray-300 mb-6">
              Start planning your next adventure.
            </p>
            <button
              onClick={onPlanTripClick}
              className="px-6 py-3 bg-primary text-white font-bold rounded-full hover:bg-secondary transition"
            >
              Plan a New Trip
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {trips.map((trip) => (
              <div
                key={trip._id}
                className="bg-white bg-opacity-10 p-6 rounded-lg shadow-lg"
              >
                <h3 className="text-xl font-bold text-secondary">
                  {trip.destination}
                </h3>

                <p className="text-gray-300 mt-2">
                  📅{" "}
                  {trip.startDate
                    ? new Date(trip.startDate).toLocaleDateString()
                    : "N/A"}{" "}
                  →{" "}
                  {trip.endDate
                    ? new Date(trip.endDate).toLocaleDateString()
                    : "N/A"}
                </p>

                <p className="text-gray-300">
                  💰 Budget: ₹{trip.budget || "N/A"}
                </p>

                <p className="text-gray-300">
                  🎯 Style: {trip.travelStyle}
                </p>

                <p className="text-sm text-gray-400 mt-3">
                  Saved on{" "}
                  {new Date(trip.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyTrips;
