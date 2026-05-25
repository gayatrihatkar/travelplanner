import React, { useState, useCallback, useEffect } from "react";
import GeneratedPlan from "./GeneratedPlan";
import Spinner from "./common/Spinner";
import ExplorePage from "./ExplorePage";
import BudgetPlans from "./BudgetPlans";

interface TripDetails {
  destination: string;
  startDate: string;
  endDate: string;
  budget: string;
  budgetType: string;
  travelStyle: string;
}

interface Props {
  initialDestination?: string;
  currentUser: {
    _id: string;
  };
}

const TripPlanner: React.FC<Props> = ({
  initialDestination,
  currentUser,
}) => {
  const [tripDetails, setTripDetails] = useState<TripDetails>({
    destination: "",
    startDate: "",
    endDate: "",
    budget: "50000",
    budgetType: "medium",
    travelStyle: "adventure",
  });

  const [generatedPlan, setGeneratedPlan] = useState<string | null>(null);

  const [coords, setCoords] = useState({
    lat: 19.076,
    lng: 72.8777,
  });

  const [showExplore, setShowExplore] = useState(false);
  const [showBudgetPage, setShowBudgetPage] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Autofill destination
  useEffect(() => {
    if (initialDestination) {
      setTripDetails((prev) => ({
        ...prev,
        destination: initialDestination,
      }));
    }
  }, [initialDestination]);

  const handleInputChange = useCallback((e: any) => {
    const { name, value } = e.target;
    setTripDetails((prev) => ({ ...prev, [name]: value }));
  }, []);

  // ✅ Budget selection handler
  const handleBudgetSelect = (type: string, amount: number) => {
    setTripDetails((prev) => ({
      ...prev,
      budgetType: type,
      budget: String(amount),
    }));
    setShowBudgetPage(false);
  };

  // 🚀 Generate Trip
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setGeneratedPlan(null);
    setError(null);

    try {
      const res = await fetch(
        "http://localhost:5000/api/ai/generate-itinerary",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(tripDetails),
        }
      );

      const data = await res.json();

      const plan =
        data?.itinerary ||
        `Trip to ${tripDetails.destination} from ${tripDetails.startDate} to ${tripDetails.endDate}`;

      setGeneratedPlan(plan);

      // 🌍 Get coordinates
      const geoRes = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
          tripDetails.destination
        )}`,
        { headers: { "User-Agent": "travel-app" } }
      );

      const geoData = await geoRes.json();

      if (Array.isArray(geoData) && geoData.length > 0) {
        setCoords({
          lat: Number(geoData[0].lat),
          lng: Number(geoData[0].lon),
        });
      }

      // 💾 Save trip
      await fetch("http://localhost:5000/api/trips/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: currentUser._id,
          ...tripDetails,
          itinerary: plan,
        }),
      });
    } catch (err) {
      console.error(err);
      setError("Error generating trip");
    } finally {
      setIsLoading(false);
    }
  };

  // 🌍 Explore Page
  if (showExplore) {
    return (
      <ExplorePage
        destination={tripDetails.destination}
        coords={coords}
        onBack={() => setShowExplore(false)}
      />
    );
  }

  // 💸 Budget Page
  if (showBudgetPage) {
    return (
      <BudgetPlans
        onSelect={handleBudgetSelect}
        onBack={() => setShowBudgetPage(false)}
      />
    );
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="relative z-0 bg-gradient-to-br from-black/80 to-gray-900/80 p-8 rounded-2xl shadow-2xl border border-gray-700">

        <h2 className="text-4xl font-bold text-white text-center mb-6">
          ✈️ Plan Your Dream Trip
        </h2>

        {!generatedPlan && !isLoading && (
          <>
            {/* 💸 Budget Button */}
            <button
              onClick={() => setShowBudgetPage(true)}
              className="mb-5 w-full bg-yellow-500 hover:bg-yellow-600 py-3 rounded-lg text-white font-semibold"
            >
              💸 Select Budget Plan
            </button>

            <form onSubmit={handleSubmit} className="space-y-5">

              <input
                type="text"
                name="destination"
                placeholder="🌍 Destination"
                value={tripDetails.destination}
                onChange={handleInputChange}
                className="w-full p-3 rounded bg-white/10 text-white border"
                required
              />

              <input
                type="text"
                value={`₹ ${tripDetails.budget} (${tripDetails.budgetType})`}
                readOnly
                className="w-full p-3 rounded bg-gray-700 text-white border"
              />

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="date"
                  name="startDate"
                  min={today}
                  onChange={handleInputChange}
                  className="p-3 rounded bg-white/10 text-white border"
                  required
                />
                <input
                  type="date"
                  name="endDate"
                  min={today}
                  onChange={handleInputChange}
                  className="p-3 rounded bg-white/10 text-white border"
                  required
                />
              </div>

              <button className="w-full bg-blue-600 py-3 rounded text-white">
                🚀 Generate My Trip
              </button>
            </form>
          </>
        )}

        {isLoading && <Spinner />}
        {error && <p className="text-red-400">{error}</p>}

        {generatedPlan && (
          <div className="mt-6">
            <GeneratedPlan
              plan={generatedPlan}
              onReset={() => setGeneratedPlan(null)}
            />

            <button
              onClick={() => setShowExplore(true)}
              className="mt-6 w-full bg-green-600 hover:bg-green-700 py-3 rounded text-white font-semibold"
            >
              🌍 Explore Nearby Places
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TripPlanner;