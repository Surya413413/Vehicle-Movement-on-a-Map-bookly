import React, { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Polyline, useMap } from "react-leaflet";
import L from "leaflet";
import Controls from "./Controls";
import { calculateSpeedKmH } from "../utils/calculateSpeed";
import "./VehicleMap.css";

const INITIAL_CENTER = [17.385044, 78.486671];

const vehicleIcon = L.divIcon({
  className: "vehicle-icon",
  html: "🚗",
  iconSize: [24, 24],
});

function MapUpdater({ position, follow }) {
  const map = useMap();
  useEffect(() => {
    if (follow && position && position[0] && position[1]) {
      map.setView(position);
    }
  }, [position, follow, map]);
  return null;
}

function VehicleMap() {
  const [routeData, setRouteData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    fetch("/dummy-route.json")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((p) => ({
          lat: p.lat || p.latitude,
          lng: p.lng || p.longitude,
          timestamp: p.timestamp || Date.now(),
        }));
        setRouteData(formatted);
      })
      .catch((err) => console.error("Error loading route:", err));
  }, []);

  useEffect(() => {
    if (isPlaying && routeData.length > 0 && currentIndex < routeData.length - 1) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => prev + 1);
      }, 2000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, currentIndex, routeData]);

  const currentPosition = routeData[currentIndex] || routeData[0];

  const togglePlay = () => setIsPlaying((prev) => !prev);
  const resetSimulation = () => {
    setIsPlaying(false);
    setCurrentIndex(0);
  };

  if (!routeData.length || !currentPosition?.lat || !currentPosition?.lng) {
    return <p className="loading-text">Loading route data...</p>;
  }

  return (
    <div className="map-container">
      <MapContainer center={INITIAL_CENTER} zoom={15} scrollWheelZoom className="map">
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapUpdater position={[currentPosition.lat, currentPosition.lng]}/>

        <Polyline
          positions={routeData.map((p) => [p.lat, p.lng])}
          pathOptions={{ color: "gray", weight: 3 }}
        />
        <Polyline
          positions={routeData.slice(0, currentIndex + 1).map((p) => [p.lat, p.lng])}
          pathOptions={{ color: "red", weight: 4 }}
        />

        <Marker
          key={`${currentPosition.lat}-${currentPosition.lng}`}
          position={[currentPosition.lat, currentPosition.lng]}
          icon={vehicleIcon}
        />
      </MapContainer>

    
      <div className="controls-overlay">
        <Controls
          currentPosition={currentPosition}
          isPlaying={isPlaying}
          togglePlay={togglePlay}
          resetSimulation={resetSimulation}
          speed={calculateSpeedKmH(currentIndex, routeData)}
        />

      </div>
    </div>
  );
}

export default VehicleMap;








