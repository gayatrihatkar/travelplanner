import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useEffect } from "react";

type Props = {
  location: { lat: number; lng: number };
  places?: any[];
};

// ✅ Auto recenter
function Recenter({ location }: { location: { lat: number; lng: number } }) {
  const map = useMap();

  useEffect(() => {
    map.setView([location.lat, location.lng], 12);
  }, [location, map]);

  return null;
}

export default function Map({ location, places }: Props) {
  const position: [number, number] = [location.lat, location.lng];

  return (
    <MapContainer
      center={position}
      zoom={10}
      style={{ height: "450px", width: "100%", borderRadius: "12px" }}
    >
      {/* ✅ English tiles */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png"
      />

      <Recenter location={location} />

      {/* 📍 Main destination */}
      <Marker position={position}>
        <Popup>📍 Destination</Popup>
      </Marker>

      {/* 🔥 Places */}
      {places?.map((p: any) => {
        const name =
          p.tags?.name ||
          p.tags?.["name:en"] || // ✅ English fallback
          "Tourist Place";

        return (
          <Marker key={p.id} position={[p.lat, p.lon]}>
            <Popup>
              <strong>{name}</strong>
              <br />
              {p.tags?.tourism || p.tags?.amenity || "Place"}
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}