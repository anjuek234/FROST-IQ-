

import { useState } from "react";
import "./ScenarioSimulator.css";

import {
  GitBranch,
  AlertTriangle,
  CheckCircle,
  MapPin,
  Route,
  RefreshCcw,
  Play,
  ShieldAlert,
} from "lucide-react";

import Layout from "../components/Layout";
import "./ScenarioSimulator.css";

// Sample Himalayan road network
// Distances are illustrative, not verified road distances.

const roads = [
  { id: "R1", from: "Patlikuhal Warehouse", to: "Naggar Junction", distance: 8 },
  { id: "R2", from: "Naggar Junction", to: "Manali", distance: 12 },
  { id: "R3", from: "Patlikuhal Warehouse", to: "Kullu Junction", distance: 10 },
  { id: "R4", from: "Kullu Junction", to: "Manali", distance: 18 },
  { id: "R5", from: "Naggar Junction", to: "Solang Valley", distance: 15 },
  { id: "R6", from: "Kullu Junction", to: "Sissu", distance: 35 },
  { id: "R7", from: "Manali", to: "Sissu", distance: 20 },
  { id: "R8", from: "Solang Valley", to: "Sissu", distance: 25 },
];

const destinations = [
  "Manali",
  "Solang Valley",
  "Sissu",
];

// Dijkstra's shortest-path algorithm
function findRoute(start, destination, blockedRoad) {
  const distances = {};
  const previous = {};
  const unvisited = new Set();

  const locations = new Set();

  roads.forEach((road) => {
    locations.add(road.from);
    locations.add(road.to);
  });

  locations.forEach((location) => {
    distances[location] = Infinity;
    unvisited.add(location);
  });

  distances[start] = 0;

  while (unvisited.size > 0) {
    let current = null;

    for (const location of unvisited) {
      if (
        current === null ||
        distances[location] < distances[current]
      ) {
        current = location;
      }
    }

    if (
      current === null ||
      distances[current] === Infinity
    ) {
      break;
    }

    if (current === destination) {
      break;
    }

    unvisited.delete(current);

    const connectedRoads = roads.filter(
      (road) =>
        road.id !== blockedRoad &&
        (road.from === current || road.to === current)
    );

    connectedRoads.forEach((road) => {
      const next =
        road.from === current ? road.to : road.from;

      if (!unvisited.has(next)) return;

      const newDistance =
        distances[current] + road.distance;

      if (newDistance < distances[next]) {
        distances[next] = newDistance;
        previous[next] = current;
      }
    });
  }

  if (distances[destination] === Infinity) {
    return null;
  }

  const path = [];
  let current = destination;

  while (current) {
    path.unshift(current);
    current = previous[current];
  }

  return {
    path,
    distance: distances[destination],
  };
}

export default function ScenarioSimulator() {
  const [selectedRoad, setSelectedRoad] = useState("R2");
  const [simulation, setSimulation] = useState(null);

  function runSimulation() {
    const results = destinations.map((destination) => {
      const original = findRoute(
        "Patlikuhal Warehouse",
        destination,
        null
      );

      const alternative = findRoute(
        "Patlikuhal Warehouse",
        destination,
        selectedRoad
      );

      return {
        destination,
        original,
        alternative,
        affected:
          !alternative ||
          original?.distance !== alternative?.distance,
      };
    });

    setSimulation({
      blockedRoad: selectedRoad,
      results,
    });
  }

  function resetSimulation() {
    setSimulation(null);
    setSelectedRoad("R2");
  }

  const affectedCount = simulation
    ? simulation.results.filter((item) => item.affected).length
    : 0;

  const unreachableCount = simulation
    ? simulation.results.filter((item) => !item.alternative).length
    : 0;

  const blockedRoadDetails = roads.find(
    (road) => road.id === selectedRoad
  );

  return (
    <Layout>
      <div className="simulation-page">

        {/* Header */}
        <div className="page-header">
          <div>
            <h1>Scenario Simulator</h1>
            <p>
              Simulate Himalayan winter road disruptions and
              identify alternative emergency delivery routes.
            </p>
          </div>

          <div className="simulation-heading-icon">
            <GitBranch size={28} />
          </div>
        </div>

        {/* Warning */}
        <div className="simulation-warning">
          <AlertTriangle size={22} />

          <div>
            <strong>Simulation Environment</strong>
            <p>
              This demonstration uses an illustrative Himalayan
              road network. It does not represent live road
              conditions or verified travel distances.
            </p>
          </div>
        </div>

        {/* Configuration */}
        <div className="simulation-control-card">

          <h2>
            <ShieldAlert size={20} />
            Configure Emergency Scenario
          </h2>

          <p>
            Select a road segment to simulate as blocked due
            to heavy snowfall, landslides or winter emergencies.
          </p>

          <div className="simulation-form">

            <div className="form-group">
              <label>Select Road to Block</label>

              <select
                value={selectedRoad}
                onChange={(event) => {
                  setSelectedRoad(event.target.value);
                  setSimulation(null);
                }}
              >
                {roads.map((road) => (
                  <option key={road.id} value={road.id}>
                    {road.id}: {road.from} to {road.to}
                  </option>
                ))}
              </select>
            </div>

            <div className="simulation-road-details">
              <span>Selected Road</span>

              <strong>
                {blockedRoadDetails.from} → {blockedRoadDetails.to}
              </strong>

              <span>
                Illustrative distance: {blockedRoadDetails.distance} km
              </span>
            </div>

          </div>

          <div className="simulation-actions">

            <button
              className="submit-btn"
              onClick={runSimulation}
            >
              <Play size={17} />
              Run Simulation
            </button>

            <button
              className="reset-simulation-btn"
              onClick={resetSimulation}
            >
              <RefreshCcw size={17} />
              Reset
            </button>

          </div>

        </div>

        {/* Results */}
        {simulation && (
          <>

            <div className="simulation-results-header">
              <div>
                <h2>Simulation Results</h2>

                <p>
                  Road {simulation.blockedRoad} has been
                  marked as blocked in this simulation.
                </p>
              </div>

              <span className="simulation-complete-badge">
                Simulation Completed
              </span>
            </div>

            {/* Summary */}
            <div className="simulation-summary-grid">

              <div className="simulation-summary-card">
                <Route size={23} />
                <h3>Destinations Checked</h3>
                <h2>{simulation.results.length}</h2>
              </div>

              <div className="simulation-summary-card">
                <AlertTriangle size={23} />
                <h3>Routes Affected</h3>
                <h2>{affectedCount}</h2>
              </div>

              <div className="simulation-summary-card">
                <ShieldAlert size={23} />
                <h3>Unreachable Communities</h3>
                <h2>{unreachableCount}</h2>
              </div>

            </div>

            {/* Comparison */}
            <div className="simulation-table-card">

              <h2>Original vs Alternative Delivery Routes</h2>

              <div className="table-container">

                <table>
                  <thead>
                    <tr>
                      <th>Destination</th>
                      <th>Original Route</th>
                      <th>Original Distance</th>
                      <th>Alternative Route</th>
                      <th>New Distance</th>
                      <th>Result</th>
                    </tr>
                  </thead>

                  <tbody>
                    {simulation.results.map((result) => (
                      <tr key={result.destination}>

                        <td>
                          <strong>{result.destination}</strong>
                        </td>

                        <td>
                          {result.original
                            ? result.original.path.join(" → ")
                            : "Unavailable"}
                        </td>

                        <td>
                          {result.original
                            ? `${result.original.distance} km`
                            : "N/A"}
                        </td>

                        <td>
                          {result.alternative
                            ? result.alternative.path.join(" → ")
                            : "No available route"}
                        </td>

                        <td>
                          {result.alternative
                            ? `${result.alternative.distance} km`
                            : "N/A"}
                        </td>

                        <td>
                          {result.alternative ? (
                            <span
                              className={
                                result.affected
                                  ? "simulation-status affected"
                                  : "simulation-status safe"
                              }
                            >
                              {result.affected
                                ? "Route Changed"
                                : "Unaffected"}
                            </span>
                          ) : (
                            <span className="simulation-status blocked">
                              Unreachable
                            </span>
                          )}
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>

              </div>
            </div>

            {/* Recommendation */}
            <div className="simulation-recommendation">

              {unreachableCount > 0 ? (
                <AlertTriangle size={23} />
              ) : (
                <CheckCircle size={23} />
              )}

              <div>
                <h3>Coordinator Review Required</h3>

                <p>
                  {unreachableCount > 0
                    ? `${unreachableCount} destination(s) have no available connection in the sample network. Emergency coordinators should review additional response options.`
                    : "Alternative connections were found for all destinations in the sample network. Review changed routes before approving an operational plan."}
                </p>

                <p>
                  This simulation is advisory only.
                  No actual delivery assignment has been changed.
                </p>
              </div>

            </div>

          </>
        )}

        {/* Empty state */}
        {!simulation && (
          <div className="simulation-empty-state">
            <MapPin size={35} />

            <h3>Ready to Simulate a Road Disruption?</h3>

            <p>
              Choose a Himalayan road segment above and click
              Run Simulation to compare original and alternative
              delivery routes.
            </p>
          </div>
        )}

      </div>
    </Layout>
  );
}
