


import { useState } from "react";
import {
  AlertTriangle,
  MapPin,
  Plus,
  CheckCircle,
} from "lucide-react";
import Layout from "../components/Layout";
import { locations } from "../data/Locations";

export default function Incidents() {
  const [incidents, setIncidents] = useState([
    {
      id: "INC001",
      type: "Heavy Snowfall",
      location: "Leh, Ladakh",
      severity: "High",
      description:
        "Heavy snowfall reported in the demonstration area.",
      status: "Reported",
    },
    {
      id: "INC002",
      type: "Road Blockage",
      location: "Manali, Himachal Pradesh",
      severity: "Critical",
      description:
        "Illustrative road blockage incident.",
      status: "Under Review",
    },
  ]);

  const [form, setForm] = useState({
    type: "",
    location: "",
    severity: "Medium",
    description: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !form.type ||
      !form.location ||
      !form.description.trim()
    ) {
      setMessage("Please complete all required fields.");
      return;
    }

    const selectedLocation = locations.find(
      (location) => location.id === form.location
    );

    if (!selectedLocation) {
      setMessage("Please select a valid Himalayan location.");
      return;
    }

    const newIncident = {
      id: `INC${String(incidents.length + 1).padStart(3, "0")}`,
      type: form.type,
      location: `${selectedLocation.name}, ${selectedLocation.state}`,
      severity: form.severity,
      description: form.description.trim(),
      status: "Reported",
    };

    setIncidents((previous) => [
      newIncident,
      ...previous,
    ]);

    setForm({
      type: "",
      location: "",
      severity: "Medium",
      description: "",
    });

    setMessage("Emergency incident reported successfully!");
  };

  return (
    <Layout>
      <div className="page-container">

        <div className="page-header">
          <div>
            <h1>Emergency Incidents</h1>
            <p>
              Report and monitor winter emergencies across Himalayan regions.
            </p>
          </div>
        </div>

        <div className="incident-layout">

          {/* Report Emergency Form */}
          <section className="incident-form-card">

            <div className="section-heading">
              <AlertTriangle size={22} />
              <h2>Report an Emergency</h2>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label htmlFor="type">
                  Emergency Type *
                </label>

                <select
                  id="type"
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Select emergency type
                  </option>
                  <option value="Heavy Snowfall">Heavy Snowfall</option>
                  <option value="Road Blockage">Road Blockage</option>
                  <option value="Avalanche Risk">Avalanche Risk</option>
                  <option value="Extreme Cold">Extreme Cold</option>
                  <option value="Medical Emergency">Medical Emergency</option>
                  <option value="Power Outage">Power Outage</option>
                  <option value="Food Shortage">Food Shortage</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="location">
                  Emergency Location *
                </label>

                <select
                  id="location"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Select Himalayan location
                  </option>

                  {locations.map((location) => (
                    <option
                    key={location.id}
                    value={location.id}>
                        {location.name}
                        </option>))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="severity">
                  Severity Level *
                </label>

                <select
                  id="severity"
                  name="severity"
                  value={form.severity}
                  onChange={handleChange}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="description">
                  Incident Description *
                </label>

                <textarea
                  id="description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the emergency and assistance required..."
                  rows="5"
                  required
                />
              </div>

              <button
                type="submit"
                className="primary-button"
              >
                <Plus size={18} />
                Submit Emergency Report
              </button>

              {message && (
                <p className="form-message" role="status">
                  {message}
                </p>
              )}

            </form>
          </section>

          {/* Incident List */}
          <section className="incident-list-card">

            <div className="section-heading">
              <MapPin size={22} />
              <h2>Reported Incidents</h2>
            </div>

            <div className="incident-list">

              {incidents.map((incident) => (
                <div
                  className="incident-item"
                  key={incident.id}
                >

                  <div className="incident-item-header">
                    <div>
                      <h3>{incident.type}</h3>
                      <span className="incident-id">
                        {incident.id}
                      </span>
                    </div>

                    <span
                      className={`severity-badge ${incident.severity.toLowerCase()}`}
                    >
                      {incident.severity}
                    </span>
                  </div>

                  <p className="incident-location">
                    <MapPin size={15} />
                    {incident.location}
                  </p>

                  <p className="incident-description">
                    {incident.description}
                  </p>

                  <div className="incident-status">
                    <CheckCircle size={15} />
                    {incident.status}
                  </div>

                </div>
              ))}

              {incidents.length === 0 && (
                <p>No incidents have been reported yet.</p>
              )}

            </div>
          </section>

        </div>

        <p className="demo-note">
          Note: The displayed incidents are demonstration records,
          not verified live emergency reports.
        </p>

      </div>
    </Layout>
  );
}
