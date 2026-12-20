
import {
  Siren,
  ShieldAlert,
  Package,
  Activity,
  CloudSnow,
  AlertTriangle
} from "lucide-react";

import Layout from "../components/Layout";
import HimalayanMap from "../components/HimalayanMap";

import {
  locations,
  communities,
  warehouses
} from "../data/Locations";

// Demonstration incident records
// These are not verified live emergency reports.
const incidents = [
  {
    id: "INC001",
    locationId: "LOC001",
    type: "Heavy Snowfall",
    severity: "Critical",
    status: "Pending"
  },
  {
    id: "INC002",
    locationId: "LOC002",
    type: "Road Blockage",
    severity: "High",
    status: "Verified"
  },
  {
    id: "INC003",
    locationId: "LOC003",
    type: "Power Outage",
    severity: "Medium",
    status: "Pending"
  }
];

export default function Dashboard() {

  // Dashboard statistics
  const activeIncidents = incidents.length;

  const communitiesAtRisk = locations.filter(
    (location) => location.risk === "High"
  ).length;

  const availableWarehouses = warehouses.length;

  const stats = [
    {
      title: "Active Incidents",
      value: activeIncidents,
      description: "Demonstration emergency reports",
      icon: Siren,
      color: "red"
    },
    {
      title: "Communities at Risk",
      value: communitiesAtRisk,
      description: "Locations classified as high risk",
      icon: ShieldAlert,
      color: "orange"
    },
    {
      title: "Relief Warehouses",
      value: availableWarehouses,
      description: "Registered demonstration warehouses",
      icon: Package,
      color: "blue"
    },
    {
      title: "Response Readiness",
      value: "86%",
      description: "Illustrative readiness indicator",
      icon: Activity,
      color: "green"
    }
  ];

  return (
    <Layout>
      <div className="dashboard">

        {/* Dashboard Header */}
        <div className="page-header">

          <div>
            <h1>Winter Emergency Dashboard</h1>

            <p>
              Monitor incidents, community risks and emergency resources
              across the Indian Himalayan region.
            </p>
          </div>

          <div className="weather-card">
            <CloudSnow size={28} />

            <div>
              <strong>Winter Alert</strong>
              <span>Demo weather status</span>
            </div>
          </div>

        </div>

        {/* Statistics Cards */}
        <div className="stats-grid">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className="stat-card" key={stat.title}>

                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={24} />
                </div>

                <h3>{stat.title}</h3>
                <h2>{stat.value}</h2>
                <p>{stat.description}</p>

              </div>
            );
          })}

        </div>

        {/* Interactive Himalayan Map */}
        <div className="dashboard-section">

          <HimalayanMap />

        </div>

        {/* Himalayan Locations */}
        <div className="dashboard-section">

          <div className="section-header">
            <h2>Monitored Himalayan Locations</h2>
            <span>{locations.length} Locations</span>
          </div>

          <div className="table-container">

            <table>

              <thead>
                <tr>
                  <th>Location</th>
                  <th>District</th>
                  <th>State</th>
                  <th>Risk Level</th>
                </tr>
              </thead>

              <tbody>

                {locations.map((location) => (
                  <tr key={location.id}>

                    <td>{location.name}</td>
                    <td>{location.district}</td>
                    <td>{location.state}</td>

                    <td>
                      <span
                        className={`severity ${location.risk.toLowerCase()}`}
                      >
                        {location.risk}
                      </span>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>

        {/* Recent Emergency Reports */}
        <div className="dashboard-section">

          <div className="section-header">
            <h2>Recent Emergency Reports</h2>
            <span>Sample data</span>
          </div>

          <div className="table-container">

            <table>

              <thead>
                <tr>
                  <th>Incident ID</th>
                  <th>Location</th>
                  <th>Incident Type</th>
                  <th>Severity</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {incidents.map((incident) => {

                  const location = locations.find(
                    (item) => item.id === incident.locationId
                  );

                  return (
                    <tr key={incident.id}>

                      <td>{incident.id}</td>

                      <td>
                        {location
                          ? `${location.name}, ${location.state}`
                          : "Unknown location"}
                      </td>

                      <td>{incident.type}</td>

                      <td>
                        <span
                          className={`severity ${incident.severity.toLowerCase()}`}
                        >
                          {incident.severity}
                        </span>
                      </td>

                      <td>{incident.status}</td>

                    </tr>
                  );

                })}

              </tbody>

            </table>

          </div>

        </div>

        {/* Emergency Notice */}
        <div className="alert-banner">

          <AlertTriangle size={22} />

          <div>

            <strong>Emergency response notice</strong>

            <p>
              This dashboard currently uses demonstration data.
              Connect and verify the backend data before making
              real emergency response decisions.
            </p>

          </div>

        </div>

      </div>
    </Layout>
  );
}
