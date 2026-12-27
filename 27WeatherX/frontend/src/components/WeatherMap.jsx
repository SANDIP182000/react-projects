import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useCallLocation } from "../contexts/locationContext";

function MapPosition({ lat, lon }) {
  const map = useMap();

  useEffect(() => {
    map.setView([lat, lon], map.getZoom());
  }, [lat, lon, map]);

  return null;
}

function WeatherMap() {
  const { lonLat } = useCallLocation();
  const lon = Number(lonLat.lon);
  const lat = Number(lonLat.lat);
  const validPosition = Number.isFinite(lat) && Number.isFinite(lon);
  const position = validPosition ? [lat, lon] : [22.57, 88.36];

  return (
    <MapContainer
      center={position}
      zoom={11}
      style={{ height: "500px", width: "75%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap"
      />

      <Marker position={position}>
        <Popup>Weather</Popup>
      </Marker>
      <MapPosition lat={position[0]} lon={position[1]} />
    </MapContainer>
  );
}

export default React.memo(WeatherMap);