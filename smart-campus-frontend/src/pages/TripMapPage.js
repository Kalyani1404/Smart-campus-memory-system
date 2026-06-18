import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Tooltip } from "react-leaflet";
import { useNavigate } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import "../styles/category.css";

import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";

// 🔥 CUSTOM ICON
const customIcon = L.icon({
  iconUrl: markerIcon,
  iconSize: [25, 35]
});

const TripMapPage = () => {

  const navigate = useNavigate();

  const [yearFilter, setYearFilter] = useState("All");

  // 🔥 TRIP DATA WITH YEAR + CLASS
  const trips = [
    { id: 1, title: "Manali", lat: 32.2432, lng: 77.1892, year: "2024", class: "BCA 3", route: "/trip-gallery/manali" },
    { id: 2, title: "Malvan", lat: 16.0590, lng: 73.4617, year: "2025", class: "MCA", route: "/trip-gallery/malvan" },
    { id: 3, title: "Malvan", lat: 16.0590, lng: 73.4617, year: "2025", class: "MBA", route: "/trip-gallery/malvan" },
    { id: 4, title: "Goa", lat: 15.2993, lng: 74.1240, year: "2025", class: "MCA 2", route: "/trip-gallery/goa" }
  ];

  // 🔥 FILTER LOGIC
  const filteredTrips = trips.filter(t =>
    yearFilter === "All" || t.year === yearFilter
  );

  return (
    <div className="category-page">

      <h1 className="category-title">🗺️ India Trip Memory Map</h1>

      {/* 🔥 FILTER */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <select onChange={(e) => setYearFilter(e.target.value)}>
          <option value="All">All Years</option>
          <option value="2025">2025</option>
          <option value="2024">2024</option>
          <option value="2023">2023</option>
          <option value="2022">2022</option>
        </select>
      </div>

      {/* 🔥 MAP */}
      <MapContainer
        center={[22.9734, 78.6569]} // India center
        zoom={5}
        maxBounds={[[6, 68], [37, 97]]} // India boundary
        style={{ height: "500px", borderRadius: "20px" }}
      >

        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {filteredTrips.map((trip) => (
          <Marker
            key={trip.id}
            position={[trip.lat, trip.lng]}
            icon={customIcon}
            eventHandlers={{
              click: () => navigate(trip.route)
            }}
          >
            {/* 🔥 TOOLTIP */}
            <Tooltip direction="top" offset={[0, -10]} opacity={1}>
              <span>
                📍 {trip.title} <br />
                🎓 {trip.class} <br />
                📅 {trip.year}
              </span>
            </Tooltip>

          </Marker>
        ))}

      </MapContainer>

    </div>
  );
};

export default TripMapPage;