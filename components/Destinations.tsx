import React, { useEffect, useState, useMemo } from "react";
import Card from "./common/Card";
import type { Destination } from "../types";

interface DestinationsProps {
  onSelectDestination: (destination: Destination) => void;
}

const Destinations: React.FC<DestinationsProps> = ({ onSelectDestination }) => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [search, setSearch] = useState("");

  // ✅ LOAD INITIAL + LOCAL
  useEffect(() => {
    fetch("http://localhost:5000/api/destinations")
      .then((res) => res.json())
      .then((data) => {
        const local = JSON.parse(
          localStorage.getItem("customDestinations") || "[]"
        );
        setDestinations([...data, ...local]);
      })
      .catch(console.error);
  }, []);

  // ✅ AUTO ADD DESTINATION (AI SIMULATION)
  useEffect(() => {
    if (!search) return;

    const exists = destinations.some(
      (d) => d.name.toLowerCase() === search.toLowerCase()
    );

    if (!exists) {
      const newDest: Destination = {
        _id: Date.now().toString(),
        name: search,
        image: `https://source.unsplash.com/400x300/?${encodeURIComponent(search)}`,
        description: `Discover the beauty of ${search}.`,
        tags: ["ai-generated", "trending"],
      };

      const updated = [...destinations, newDest];
      setDestinations(updated);

      const existing = JSON.parse(
        localStorage.getItem("customDestinations") || "[]"
      );

      localStorage.setItem(
        "customDestinations",
        JSON.stringify([...existing, newDest])
      );
    }
  }, [search]);

  // ✅ FILTER
  const filtered = useMemo(() => {
    if (!search) return destinations;

    const term = search.toLowerCase();

    return destinations.filter(
      (d) =>
        d.name.toLowerCase().includes(term) ||
        d.tags?.some((tag) => tag.toLowerCase().includes(term))
    );
  }, [search, destinations]);

  return (
    <div className="max-w-7xl mx-auto px-6 text-white">
      {/* 🔍 SEARCH */}
      <input
        className="w-full p-3 mb-6 rounded bg-white/10 border border-gray-500"
        placeholder="Search destinations..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🌍 DESTINATIONS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((dest) => (
          <Card
            key={dest._id || dest.name}
            destination={dest}
            onSelect={onSelectDestination}
          />
        ))}
      </div>
    </div>
  );
};

export default Destinations;