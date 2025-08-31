import React, { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Polyline, Marker, Tooltip } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { LatLngExpression, LatLngTuple } from "leaflet";

const start: LatLngTuple = [6.9271, 79.8612];  // Colombo Fort
const end: LatLngTuple = [6.9271, 79.8712];    // ~1 km east
const midStation: LatLngTuple = [6.9271, 79.8662]; // midway station

// Start icon
const startIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png", 
  iconSize: [30, 30],
  iconAnchor: [15, 30],
});

// Common station icon (used for both mid + end)
const stationIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/149/149059.png", // station pin
  iconSize: [28, 28],
  iconAnchor: [14, 28],
});

// Bike icon
const bikeIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/3448/3448339.png", 
  iconSize: [35, 35],
  iconAnchor: [17, 17],
});
interface RideDemoProps {
  isRideStarted: boolean;
  onRideUpdate?: (distance: number, duration: number) => void;
}

const RideDemo: React.FC<RideDemoProps> = ({ isRideStarted, onRideUpdate }) => {
  const [routeCoords, setRouteCoords] = useState<LatLngExpression[]>([]);
  const [markerPos, setMarkerPos] = useState<LatLngExpression>(start);
  const [distance, setDistance] = useState(0);
  const [duration, setDuration] = useState(0);
  const stepRef = useRef(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Fetch route from OSRM
  useEffect(() => {
    const fetchRoute = async () => {
      const url = `https://router.project-osrm.org/route/v1/driving/${start[1]},${start[0]};${end[1]},${end[0]}?overview=full&geometries=geojson`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.routes && data.routes.length > 0) {
        const coords: LatLngExpression[] = data.routes[0].geometry.coordinates.map(
          (c: [number, number]) => [c[1], c[0]]
        );
        setRouteCoords(coords);
        setDistance(data.routes[0].distance);
        setDuration(data.routes[0].duration);
      }
    };
    fetchRoute();
  }, []);

  useEffect(() => {
    if (!isRideStarted || routeCoords.length === 0) return;

    stepRef.current = 0;
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      stepRef.current += 1;
      if (stepRef.current >= routeCoords.length) {
        clearInterval(intervalRef.current!);
        return;
      }

      const newPos = routeCoords[stepRef.current];
      setMarkerPos(newPos);

      const progress = stepRef.current / (routeCoords.length - 1);
      const dist = progress * 5000; 
      const dur = progress * 600;   
      setDistance(dist);
      setDuration(dur);
      
      if (onRideUpdate) onRideUpdate(dist, dur);
    }, 500);

    return () => clearInterval(intervalRef.current!);
  }, [isRideStarted, routeCoords]);

  return (
    <div className="rounded-xl overflow-hidden" style={{ width: "100%", height: "100%" }}>
      <h2 className="text-2xl font-bold text-white tracking-wide mb-4">
        Ride Map <span className="ml-2 text-base lg:text-xl">🚴</span>
      </h2>
      <div className="rounded-xl overflow-hidden" style={{ height: "500px", width: "100%" }}>
        <MapContainer center={start} zoom={13} style={{ height: "100%", width: "100%" }}>
          <TileLayer
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap contributors</a>'
          />
          {routeCoords.length > 0 && (
            <>
              {/* Progressive Polyline */}
              <Polyline 
                positions={routeCoords.slice(0, stepRef.current + 1)} 
                color="blue" 
              />

              <Marker position={start} icon={startIcon}>
                <Tooltip direction="top" offset={[0, -20]} permanent>
                  East Side Station
                </Tooltip>
              </Marker>

              {/* Mid Station */}
              <Marker position={midStation} icon={stationIcon}>
                <Tooltip direction="top" offset={[0, -20]} permanent>
                  Riverside Park
                </Tooltip>
              </Marker>

              {/* End Station */}
              <Marker position={end} icon={stationIcon}>
                <Tooltip direction="top" offset={[0, -20]} permanent>
                  Downtown Hub
                </Tooltip>
              </Marker>

              {/* Moving Bike */}
              {isRideStarted && (
                <Marker position={markerPos} icon={bikeIcon} />
              )}
            </>
          )}
        </MapContainer>
      </div>

      {isRideStarted && (
        <div style={{ marginTop: "10px" }}>
          <p>Distance: {(distance / 1000).toFixed(2)} km</p>
          <p>Duration: {(duration / 60).toFixed(1)} min</p>
        </div>
      )}
    </div>
  );
};

export default RideDemo;
