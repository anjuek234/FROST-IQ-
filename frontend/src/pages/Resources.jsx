

import { useState } from "react";

import {
  Package,
  Plus,
  Boxes,
  Truck,
  HeartPulse,
  Warehouse
} from "lucide-react";

import Layout from "../components/Layout";

import {
  locations,
  warehouses
} from "../data/Locations";

// Demonstration inventory connected to Himalayan warehouses
const initialResources = [
  {
    id: "RES001",
    name: "Food Packets",
    category: "Food",
    quantity: 500,
    warehouseId: "WH001",
    unit: "packets"
  },
  {
    id: "RES002",
    name: "Emergency Blankets",
    category: "Shelter",
    quantity: 300,
    warehouseId: "WH002",
    unit: "pieces"
  },
  {
    id: "RES003",
    name: "Medical Kits",
    category: "Medical",
    quantity: 150,
    warehouseId: "WH003",
    unit: "kits"
  },
  {
    id: "RES004",
    name: "Rescue Vehicles",
    category: "Transport",
    quantity: 12,
    warehouseId: "WH004",
    unit: "vehicles"
  },
  {
    id: "RES005",
    name: "Drinking Water",
    category: "Food",
    quantity: 250,
    warehouseId: "WH005",
    unit: "bottles"
  }
];

export default function Resources() {

  const [resources, setResources] = useState(initialResources);

  const [form, setForm] = useState({
    name: "",
    category: "Food",
    quantity: "",
    warehouseId: "",
    unit: "packets"
  });

  const [message, setMessage] = useState("");

  // Handle form changes
  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    setMessage("");
  }

  // Add a new resource
  function handleSubmit(event) {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.warehouseId ||
      !form.quantity ||
      Number(form.quantity) <= 0 ||
      !Number.isFinite(Number(form.quantity))
    ) {
      setMessage("Please enter valid resource details.");
      return;
    }

    const selectedWarehouse = warehouses.find(
      (warehouse) => warehouse.id === form.warehouseId
    );

    if (!selectedWarehouse) {
      setMessage("Please select a valid warehouse.");
      return;
    }

    const newResource = {
      id: `RES${String(Date.now())}`,
      name: form.name.trim(),
      category: form.category,
      quantity: Number(form.quantity),
      warehouseId: form.warehouseId,
      unit: form.unit
    };

    setResources((previous) => [
      ...previous,
      newResource
    ]);

    setForm({
      name: "",
      category: "Food",
      quantity: "",
      warehouseId: "",
      unit: "packets"
    });

    setMessage("Resource added successfully!");
  }

  // Calculate total inventory
  const totalItems = resources.reduce(
    (total, resource) => total + resource.quantity,
    0
  );

  const foodCount = resources.filter(
    (resource) => resource.category === "Food"
  ).length;

  const medicalCount = resources.filter(
    (resource) => resource.category === "Medical"
  ).length;

  const transportCount = resources.filter(
    (resource) => resource.category === "Transport"
  ).length;

  // Find warehouse and its corresponding Himalayan location
  function getWarehouseDetails(warehouseId) {

    const warehouse = warehouses.find(
      (item) => item.id === warehouseId
    );

    if (!warehouse) {
      return null;
    }

    const location = locations.find(
      (item) => item.id === warehouse.locationId
    );

    return {
      warehouse,
      location
    };
  }

  return (
    <Layout>
      <div className="resources-page">

        {/* Header */}
        <div className="page-header">

          <div>
            <h1>Resource Management</h1>

            <p>
              Monitor and manage emergency supplies and equipment
              across Himalayan regions.
            </p>
          </div>

          <div className="resource-heading-icon">
            <Package size={28} />
          </div>

        </div>

        {/* Summary Cards */}
        <div className="resource-summary-grid">

          <div className="resource-summary-card">
            <Boxes size={25} />
            <h3>Total Resource Units</h3>
            <h2>{totalItems.toLocaleString("en-IN")}</h2>
            <p>Across all inventory entries</p>
          </div>

          <div className="resource-summary-card">
            <Package size={25} />
            <h3>Food Entries</h3>
            <h2>{foodCount}</h2>
            <p>Food supply categories</p>
          </div>

          <div className="resource-summary-card">
            <HeartPulse size={25} />
            <h3>Medical Entries</h3>
            <h2>{medicalCount}</h2>
            <p>Medical supply categories</p>
          </div>

          <div className="resource-summary-card">
            <Truck size={25} />
            <h3>Transport Entries</h3>
            <h2>{transportCount}</h2>
            <p>Transport resource categories</p>
          </div>

        </div>

        {/* Add Resource Form */}
        <div className="resource-form-card">

          <h2>
            <Plus size={20} />
            Add New Resource
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              {/* Resource Name */}
              <div className="form-group">

                <label htmlFor="resourceName">
                  Resource Name
                </label>

                <input
                  id="resourceName"
                  type="text"
                  name="name"
                  placeholder="Example: Emergency Blankets"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* Category */}
              <div className="form-group">

                <label htmlFor="category">
                  Resource Category
                </label>

                <select
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  <option value="Food">Food</option>
                  <option value="Shelter">Shelter</option>
                  <option value="Medical">Medical</option>
                  <option value="Transport">Transport</option>
                  <option value="Other">Other</option>
                </select>

              </div>

              {/* Quantity */}
              <div className="form-group">

                <label htmlFor="quantity">
                  Available Quantity
                </label>

                <input
                  id="quantity"
                  type="number"
                  min="1"
                  step="1"
                  name="quantity"
                  placeholder="Enter quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* Unit */}
              <div className="form-group">

                <label htmlFor="unit">
                  Unit
                </label>

                <select
                  id="unit"
                  name="unit"
                  value={form.unit}
                  onChange={handleChange}
                >
                  <option value="packets">Packets</option>
                  <option value="pieces">Pieces</option>
                  <option value="kits">Kits</option>
                  <option value="vehicles">Vehicles</option>
                  <option value="bottles">Bottles</option>
                  <option value="litres">Litres</option>
                  <option value="units">Units</option>
                </select>

              </div>

              {/* Warehouse Dropdown */}
              <div className="form-group full-width">

                <label htmlFor="warehouseId">
                  Select Himalayan Warehouse
                </label>

                <select
                  id="warehouseId"
                  name="warehouseId"
                  value={form.warehouseId}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select a warehouse
                  </option>

                  {warehouses.map((warehouse) => {

                    const location = locations.find(
                      (item) => item.id === warehouse.locationId
                    );

                    return (
                      <option
                        key={warehouse.id}
                        value={warehouse.id}
                      >
                        {warehouse.name} - {location?.name}, {location?.state}
                      </option>
                    );

                  })}

                </select>

              </div>

            </div>

            {message && (
              <p className="form-message" role="status">
                {message}
              </p>
            )}

            <button type="submit" className="submit-btn">
              <Plus size={18} />
              Add Resource
            </button>

          </form>

        </div>

        {/* Resource Inventory */}
        <div className="resource-table-card">

          <div className="section-header">

            <h2>Available Resource Inventory</h2>

            <span>{resources.length} entries</span>

          </div>

          <div className="table-container">

            <table>

              <thead>
                <tr>
                  <th>Resource ID</th>
                  <th>Resource Name</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Warehouse</th>
                  <th>Location</th>
                </tr>
              </thead>

              <tbody>

                {resources.map((resource) => {

                  const details = getWarehouseDetails(
                    resource.warehouseId
                  );

                  return (
                    <tr key={resource.id}>

                      <td>{resource.id}</td>

                      <td>
                        <strong>{resource.name}</strong>
                      </td>

                      <td>{resource.category}</td>

                      <td>
                        {resource.quantity.toLocaleString("en-IN")}{" "}
                        {resource.unit}
                      </td>

                      <td>
                        <span className="resource-location">
                          <Warehouse size={14} />
                          {details?.warehouse.name || "Unknown"}
                        </span>
                      </td>

                      <td>
                        {details?.location
                          ? `${details.location.name}, ${details.location.state}`
                          : "Unknown"}
                      </td>

                    </tr>
                  );

                })}

                {resources.length === 0 && (
                  <tr>
                    <td colSpan="6">
                      No resources have been added yet.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>

        <p className="resource-disclaimer">
          Demonstration inventory using sample data. Actual stock levels
          must be confirmed before emergency allocation.
        </p>

      </div>
    </Layout>
  );
}
