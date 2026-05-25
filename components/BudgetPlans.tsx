import React, { useState } from "react";

interface Props {
  onSelect: (type: string, amount: number) => void;
  onBack: () => void;
}

const BudgetPlans: React.FC<Props> = ({ onSelect, onBack }) => {
  const [selected, setSelected] = useState<string | null>(null);

  const plans = [
    {
      type: "low",
      title: "Low Budget",
      price: 15000,
      color: "green",
      bestFor: "Students / Backpackers",
      details: [
        "🏨 Budget hotels / hostels",
        "🍜 Street food & local cafes",
        "🚌 Public transport",
        "📍 Free & low-cost attractions",
      ],
    },
    {
      type: "medium",
      title: "Medium Budget",
      price: 50000,
      color: "blue",
      bestFor: "Couples / Friends",
      details: [
        "🏨 3-Star Hotels",
        "🍽️ Restaurants + Cafes",
        "🚕 Cab + Local Transport",
        "🎟️ Paid attractions & tours",
      ],
    },
    {
      type: "luxury",
      title: "Luxury",
      price: 150000,
      color: "purple",
      bestFor: "Premium Experience",
      details: [
        "🏨 5-Star Hotels & Resorts",
        "🍷 Fine Dining",
        "🚗 Private transport",
        "✨ Exclusive experiences",
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-white bg-gradient-to-br from-black via-gray-900 to-black">

      {/* HEADER */}
      <h2 className="text-4xl font-bold mb-3 text-center">
        💸 Choose Your Budget Plan
      </h2>

      <p className="text-gray-400 mb-10 text-center max-w-xl">
        Select a budget style that matches your travel experience.
        This will help us generate a more realistic and personalized trip.
      </p>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">

        {plans.map((plan) => (
          <div
            key={plan.type}
            onClick={() => setSelected(plan.type)}
            className={`cursor-pointer p-6 rounded-2xl border transition-all duration-300 shadow-xl
              ${
                selected === plan.type
                  ? `border-${plan.color}-500 scale-105`
                  : "border-gray-700 hover:scale-105"
              }
              bg-white/5 backdrop-blur-md`}
          >

            {/* TITLE */}
            <h3 className="text-2xl font-bold mb-2 text-center">
              {plan.title}
            </h3>

            {/* PRICE */}
            <p className="text-center text-lg mb-4 text-gray-300">
              ₹{plan.price.toLocaleString()}
            </p>

            {/* BEST FOR */}
            <p className="text-center text-sm mb-4 text-gray-400 italic">
              Best for: {plan.bestFor}
            </p>

            {/* DETAILS */}
            <ul className="space-y-2 text-sm text-gray-200">
              {plan.details.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            {/* SELECT BUTTON */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelect(plan.type, plan.price);
              }}
              className={`mt-6 w-full py-2 rounded-lg font-semibold
                bg-${plan.color}-600 hover:bg-${plan.color}-700`}
            >
              Select Plan
            </button>
          </div>
        ))}
      </div>

      {/* BACK BUTTON */}
      <button
        onClick={onBack}
        className="mt-10 text-gray-400 hover:text-white underline"
      >
        ← Back to Planner
      </button>
    </div>
  );
};

export default BudgetPlans;