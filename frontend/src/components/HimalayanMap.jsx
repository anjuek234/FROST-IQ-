

import { useState, useMemo, useEffect } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  CircleMarker,
  useMap
} from "react-leaflet";

import {
  locations,
  communities,
  warehouses
} from "../data/Locations";

import L from "leaflet";

// Custom warehouse icon
const warehouseIcon = L.divIcon({
  className: "custom-map-icon",
  html: `
    <div style="
      background:#16a34a;
      color:white;
      width:32px;
      height:32px;
      border-radius:50%;
      display:flex;
      align-items:center;
      justify-content:center;
      border:3px solid white;
      box-shadow:0 2px 6px #555;
      font-size:16px;
    ">W</div>
  `,
  iconSize: [32, 32],
  iconAnchor: [16, 16]
});

// Custom community icon
const communityIcon = L.divIcon({
  className: "custom-map-icon",
  html: `
    <div style="
      background:#2563eb;
      color:white;
      width:27px;
      height:27px;
      border-radius:50%;
      display:flex;
      align-items:center;
      justify-content:center;
      border:3px solid white;
      box-shadow:0 2px 6px #555;
      font-size:12px;
      font-weight:bold;
    ">C</div>
  `,
  iconSize: [27, 27],
  iconAnchor: [13, 13]
});

// Map zoom controller
const MapController = ({ selectedLocation, visibleLocations }) => {
  const map = useMap();

  useEffect(() => {
    if (selectedLocation) {
      map.flyTo(
        [
          selectedLocation.latitude,
          selectedLocation.longitude
        ],
        9,
        { duration: 1 }
      );
    } else if (visibleLocations.length > 0) {
      const bounds = L.latLngBounds(
        visibleLocations.map((location) => [
          location.latitude,
          location.longitude
        ])
      );

      map.fitBounds(bounds, {
        padding: [40, 40],
        maxZoom: 6
      });
    }
  }, [selectedLocation, visibleLocations, map]);

  return null;
};

const HimalayanMap = () => {

  const [selectedLocation, setSelectedLocation] = useState(null);
  const [selectedState, setSelectedState] = useState("All States");

  // Risk colours
  const riskColors = {
    High: "#dc2626",
    Medium: "#f59e0b",
    Low: "#16a34a"
  };

  // Get unique states
  const states = [
    "All States",
    ...new Set(locations.map((location) => location.state))
  ];

  // Filter locations
  const filteredLocations = useMemo(() => {
    return selectedState === "All States"
      ? locations
      : locations.filter(
          (location) => location.state === selectedState
        );
  }, [selectedState]);

  // Get IDs of visible locations
  const visibleLocationIds = filteredLocations.map(
    (location) => location.id
  );

  // Filter warehouses
  const filteredWarehouses = warehouses.filter(
    (warehouse) =>
      visibleLocationIds.includes(warehouse.locationId)
  );

  // Filter communities
  const filteredCommunities = communities.filter(
    (community) =>
      visibleLocationIds.includes(community.locationId)
  );

  // Find location using ID
  const getLocation = (locationId) =>
    locations.find((location) => location.id === locationId);

  // Handle state filter
  const handleStateChange = (e) => {
    setSelectedState(e.target.value);
    setSelectedLocation(null);
  };

  // Select location
  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

      {/* Header */}
      <div className="p-5 border-b border-gray-100">

        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Himalayan Emergency Map
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Monitor emergency locations across the Indian Himalayas.
            </p>
          </div>

          {/* State Filter */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">
              FILTER BY STATE
            </label>

            <select
              value={selectedState}
              onChange={handleStateChange}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm bg-white outline-none focus:ring-2 focus:ring-blue-500"
            >
              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

        </div>

      </div>

      {/* Map Legend */}
      <div className="flex flex-wrap gap-x-6 gap-y-3 p-4 bg-gray-50 border-b text-sm">

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-600" />
          High Risk
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-orange-500" />
          Medium Risk
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-green-600 flex items-center justify-center text-white text-[8px]">
            W
          </span>
          Warehouse
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-blue-600" />
          Community
        </div>

      </div>

      {/* Interactive Map */}
      <MapContainer
        center={[30.5, 83.5]}
        zoom={5}
        scrollWheelZoom={true}
        style={{
          height: "500px",
          width: "100%"
        }}
      >

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapController
          selectedLocation={selectedLocation}
          visibleLocations={filteredLocations}
        />

        {/* Risk Location Markers */}
        {filteredLocations.map((location) => (
          <CircleMarker
            key={location.id}
            center={[
              location.latitude,
              location.longitude
            ]}
            radius={9}
            pathOptions={{
              color: riskColors[location.risk],
              fillColor: riskColors[location.risk],
              fillOpacity: 0.85,
              weight: 2
            }}
            eventHandlers={{
              click: () => handleLocationSelect(location)
            }}
          >
            <Popup>
              <strong>{location.name}</strong>
              <br />
              District: {location.district}
              <br />
              State: {location.state}
              <br />
              Risk Level: {location.risk}
            </Popup>
          </CircleMarker>
        ))}

        {/* Warehouse Markers */}
        {filteredWarehouses.map((warehouse) => {
          const location = getLocation(warehouse.locationId);

          if (!location) return null;

          return (
            <Marker
              key={warehouse.id}
              position={[
                location.latitude + 0.06,
                location.longitude - 0.06
              ]}
              icon={warehouseIcon}
            >
              <Popup>
                <strong>{warehouse.name}</strong>
                <br />
                Location: {location.name}
                <br />
                Type: Emergency Supply Centre
              </Popup>
            </Marker>
          );
        })}

        {/* Community Markers */}
        {filteredCommunities.map((community) => {
          const location = getLocation(community.locationId);

          if (!location) return null;

          return (
            <Marker
              key={community.id}
              position={[
                location.latitude - 0.06,
                location.longitude + 0.06
              ]}
              icon={communityIcon}
            >
              <Popup>
                <strong>{community.name}</strong>
                <br />
                Location: {location.name}
                <br />
                Population: {community.population}
              </Popup>
            </Marker>
          );
        })}

      </MapContainer>

      {/* Location Cards */}
      <div className="p-5">

        <div className="flex justify-between items-center mb-4">

          <div>
            <h3 className="font-bold text-gray-800">
              Himalayan Locations
            </h3>

            <p className="text-xs text-gray-500 mt-1">
              Select a location to zoom into the map.
            </p>
          </div>

          <span className="text-sm text-blue-600 font-semibold">
            {filteredLocations.length} Locations
          </span>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">

          {filteredLocations.map((location) => (

            <button
              key={location.id}
              onClick={() => handleLocationSelect(location)}
              className={`text-left border rounded-xl p-4 transition hover:bg-blue-50 hover:border-blue-300 ${
                selectedLocation?.id === location.id
                  ? "bg-blue-50 border-blue-500"
                  : "bg-white border-gray-200"
              }`}
            >

              <div className="flex justify-between items-center mb-2">

                <h4 className="font-semibold text-gray-800">
                  {location.name}
                </h4>

                <span
                  className="w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: riskColors[location.risk]
                  }}
                />

              </div>

              <p className="text-xs text-gray-500">
                {location.district}, {location.state}
              </p>

              <div className="mt-3 flex justify-between items-center">

                <span
                  className="text-xs font-semibold"
                  style={{
                    color: riskColors[location.risk]
                  }}
                >
                  {location.risk} Risk
                </span>

                <span className="text-xs text-blue-600">
                  View Map →
                </span>

              </div>

            </button>

          ))}

        </div>

        {filteredLocations.length === 0 && (
          <p className="text-center text-gray-500 py-6">
            No locations found.
          </p>
        )}

      </div>

      {/* Information Notice */}
      <div className="mx-5 mb-5 p-4 bg-blue-50 border border-blue-100 rounded-lg">

        <p className="text-sm text-blue-800">
          <strong>Map information:</strong> Warehouse and community
          markers are visually offset from their town coordinates
          to make them easier to distinguish. Their displayed
          positions are illustrative, not verified facility coordinates.
        </p>

      </div>

    </div>
  );
};

export default HimalayanMap;
