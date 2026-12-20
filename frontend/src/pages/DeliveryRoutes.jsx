

import { useState } from "react";
import "./DeliveryRoutes.css";

import {
  MapPin,
  Truck,
  Package,
  Plus,
  CheckCircle,
  Clock,
  Navigation,
} from "lucide-react";

import Layout from "../components/Layout";
import { warehouses } from "../data/Warehouses";

const initialRoutes = [
  {
    id: "ROUTE-001",
    origin: "HPSCSC Godown - Patlikuhal",
    destination: "Community North",
    district: "Kullu",
    state: "Himachal Pradesh",
    vehicle: "Rescue Vehicle 01",
    supplies: "Food and blankets",
    status: "In Transit",
  },
];

function DeliveryRoutes() {
  const [routes, setRoutes] = useState(initialRoutes);

  const [showForm, setShowForm] = useState(false);

  const [newRoute, setNewRoute] = useState({
    origin: "",
    destination: "",
    district: "",
    vehicle: "",
    supplies: "",
  });

  const handleChange = (e) => {
    setNewRoute({
      ...newRoute,
      [e.target.name]: e.target.value,
    });
  };

  const addRoute = (e) => {
    e.preventDefault();

    if (
      !newRoute.origin ||
      !newRoute.destination ||
      !newRoute.vehicle ||
      !newRoute.supplies
    ) {
      return;
    }

    const route = {
      id: `ROUTE-${String(routes.length + 1).padStart(3, "0")}`,
      ...newRoute,
      state: "Himachal Pradesh",
      status: "Pending",
    };

    setRoutes([...routes, route]);

    setNewRoute({
      origin: "",
      destination: "",
      district: "",
      vehicle: "",
      supplies: "",
    });

    setShowForm(false);
  };

  const updateStatus = (id, status) => {
    setRoutes(
      routes.map((route) =>
        route.id === id ? { ...route, status } : route
      )
    );
  };

  return (
    <Layout>
      <div className="page-container delivery-routes-page">

        <div className="page-header">
          <div>
            <h1>Delivery Routes</h1>
            <p>
              Manage emergency supply deliveries across the Himalayan region.
            </p>
          </div>

          <button
            className="primary-btn"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus size={18} />
            Add Delivery Route
          </button>
        </div>

        <div className="stats-grid">

          <div className="stat-card">
            <Truck />
            <h3>{routes.length}</h3>
            <p>Total Routes</p>
          </div>

          <div className="stat-card">
            <Clock />
            <h3>
              {routes.filter((r) => r.status === "Pending").length}
            </h3>
            <p>Pending</p>
          </div>

          <div className="stat-card">
            <Navigation />
            <h3>
              {routes.filter((r) => r.status === "In Transit").length}
            </h3>
            <p>In Transit</p>
          </div>

          <div className="stat-card">
            <CheckCircle />
            <h3>
              {routes.filter((r) => r.status === "Delivered").length}
            </h3>
            <p>Delivered</p>
          </div>

        </div>

        {showForm && (
          <form className="route-form" onSubmit={addRoute}>
            <h2>Create Delivery Route</h2>

            <label>Origin Warehouse</label>
            <select
              name="origin"
              value={newRoute.origin}
              onChange={handleChange}
              required
            >
              <option value="">Select Warehouse</option>

              {warehouses.map((warehouse) => (
                <option key={warehouse.id} value={warehouse.name}>
                  {warehouse.name} - {warehouse.district}
                </option>
              ))}
            </select>

            <label>Destination Community</label>
            <input
              name="destination"
              placeholder="Enter destination community"
              value={newRoute.destination}
              onChange={handleChange}
              required
            />

            <label>District</label>
            <select
              name="district"
              value={newRoute.district}
              onChange={handleChange}
              required
            >
              <option value="">Select District</option>
              <option value="Kullu">Kullu</option>
              <option value="Manali">Manali</option>
              <option value="Lahaul and Spiti">Lahaul and Spiti</option>
              <option value="Kangra">Kangra</option>
              <option value="Shimla">Shimla</option>
              <option value="Chamba">Chamba</option>
              <option value="Kinnaur">Kinnaur</option>
            </select>

            <label>Vehicle</label>
            <input
              name="vehicle"
              placeholder="Enter vehicle name"
              value={newRoute.vehicle}
              onChange={handleChange}
              required
            />

            <label>Emergency Supplies</label>
            <input
              name="supplies"
              placeholder="Food, blankets, medicines..."
              value={newRoute.supplies}
              onChange={handleChange}
              required
            />

            <button type="submit" className="primary-btn">
              Create Route
            </button>

            <button
              type="button"
              className="secondary-btn"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </form>
        )}

        <div className="routes-section">
          <h2>Active Delivery Routes</h2>

          {routes.map((route) => (
            <div className="route-card" key={route.id}>

              <div className="route-info">
                <h3>{route.id}</h3>

                <p>
                  <MapPin size={16} />
                  {route.origin} → {route.destination}
                </p>

                <p>
                  <Package size={16} />
                  {route.supplies}
                </p>

                <p>
                  <Truck size={16} />
                  {route.vehicle}
                </p>

                <p>
                  District: {route.district}, {route.state}
                </p>
              </div>

              <div className="route-actions">
                <span className={`status ${route.status.toLowerCase().replace(" ", "-")}`}>
                  {route.status}
                </span>

                <select
                  value={route.status}
                  onChange={(e) =>
                    updateStatus(route.id, e.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="In Transit">In Transit</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>

            </div>
          ))}

        </div>
      </div>
    </Layout>
  );
}

export default DeliveryRoutes;
