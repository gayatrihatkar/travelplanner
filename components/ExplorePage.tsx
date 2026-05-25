import React, { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Tooltip,
  useMap,
} from "react-leaflet";
import L from "leaflet";


interface Props {
  destination: string;
  coords: { lat: number; lng: number };
  onBack: () => void;
}

// 🎯 ICON
const createIcon = (url: string) =>
  new L.Icon({
    iconUrl: url,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
  });

const icons = {
  hotel: createIcon("https://cdn-icons-png.flaticon.com/512/139/139899.png"),
  restaurant: createIcon("https://cdn-icons-png.flaticon.com/512/1046/1046784.png"),
  museum: createIcon("https://cdn-icons-png.flaticon.com/512/854/854878.png"),
  location: createIcon("https://cdn-icons-png.flaticon.com/512/684/684908.png"),
};

// ✅ CONTROLLER FOR ZOOM
const MapController = ({ selected }: any) => {
  const map = useMap();

  useEffect(() => {
    if (selected) {
      map.setView(selected, 16, { animate: true });
    }
  }, [selected, map]);

  return null;
};

const ExplorePage: React.FC<Props> = ({
  destination,
  coords,
  onBack,
}) => {
  const [places, setPlaces] = useState<any[]>([]);
  const [selectedPlace, setSelectedPlace] = useState<[number, number] | null>(null);

  // 🌍 FETCH DATA
  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const query = `
        [out:json];
        (
          node["tourism"](around:3000,${coords.lat},${coords.lng});
          node["amenity"="restaurant"](around:3000,${coords.lat},${coords.lng});
          node["amenity"="hotel"](around:3000,${coords.lat},${coords.lng});
        );
        out;
        `;

        const res = await fetch(
          "https://overpass-api.de/api/interpreter",
          { method: "POST", body: query }
        );

        const data = await res.json();
        setPlaces(data.elements || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchPlaces();
  }, [coords]);

  // 🌍 ENGLISH NAME
  const getName = (place: any) =>
    place.tags?.["name:en"] ||
    place.tags?.name ||
    "Unknown Place";

  // 🎯 ICON SELECT
  const getIcon = (place: any) => {
    if (place.tags?.amenity === "hotel") return icons.hotel;
    if (place.tags?.amenity === "restaurant") return icons.restaurant;
    if (place.tags?.tourism === "museum") return icons.museum;
    return icons.location;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 text-white p-5">

      {/* HEADER */}
      <div className="flex justify-between mb-5">
        <h2 className="text-3xl font-bold">
          🌍 Explore {destination}
        </h2>

        <button
          onClick={onBack}
          className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
        >
          ← Back
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-5">

        {/* 🗺️ MAP */}
        <div className="md:col-span-2 h-[550px] rounded-2xl overflow-hidden border border-gray-700">

          <MapContainer
            center={[coords.lat, coords.lng]}
            zoom={13}
            style={{ height: "100%", width: "100%" }}
          >
            <MapController selected={selectedPlace} />

            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* MAIN */}
            <Marker
              position={[coords.lat, coords.lng]}
              icon={icons.location}
            >
              <Popup>{destination}</Popup>
              <Tooltip>{destination}</Tooltip>
            </Marker>

            {/* PLACES */}
            {places.map((place, i) => (
              <Marker
                key={i}
                position={[place.lat, place.lon]}
                icon={getIcon(place)}
                eventHandlers={{
                  click: () =>
                    setSelectedPlace([place.lat, place.lon]),
                }}
              >
                <Popup>
                  <b>{getName(place)}</b>
                </Popup>
                <Tooltip>{getName(place)}</Tooltip>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* 📋 LIST */}
        <div className="bg-white/5 p-4 rounded-2xl border border-gray-700 max-h-[550px] overflow-y-auto">

          <h3 className="text-xl font-semibold mb-4">
            Nearby Places
          </h3>

          {places.slice(0, 20).map((place, i) => (
            <div
              key={i}
              onClick={() =>
                setSelectedPlace([place.lat, place.lon])
              }
              className="p-3 mb-3 bg-gray-800 rounded hover:bg-gray-700 cursor-pointer"
            >
              <p className="font-semibold">
                {getName(place)}
              </p>
              <p className="text-sm text-gray-400">
                {place.tags?.amenity ||
                  place.tags?.tourism}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;