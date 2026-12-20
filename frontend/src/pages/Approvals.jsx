

import { useState } from "react";
import "./Approval.css";

import {
  ClipboardCheck,
  CheckCircle,
  XCircle,
  Clock,
  Package,
  Truck,
  Users,
  Eye,
  Search,
  AlertTriangle,
  MapPin,
  Filter
} from "lucide-react";

import Layout from "../components/Layout";

const initialPlans = [
  {
    id: "PLAN-001",
    community: "Manali Community",
    location: "Manali, Himachal Pradesh",
    risk: "Critical",
    supplies: "Food Packets, Blankets",
    quantity: 200,
    vehicle: "Rescue Vehicle 01",
    warehouse: "HPSCSC Godown - Patlikuhal",
    requestedBy: "Relief Coordinator",
    requestedDate: "2026-12-18",
    status: "Pending",
    description:
      "Emergency food and blanket distribution required due to severe winter conditions."
  },
  {
    id: "PLAN-002",
    community: "Leh Community",
    location: "Leh, Ladakh",
    risk: "High",
    supplies: "Medical Kits, Drinking Water",
    quantity: 150,
    vehicle: "Rescue Vehicle 02",
    warehouse: "Leh Relief Warehouse",
    requestedBy: "District Coordinator",
    requestedDate: "2026-12-19",
    status: "Pending",
    description:
      "Medical supplies and drinking water required for vulnerable residents."
  },
  {
    id: "PLAN-003",
    community: "Joshimath Community",
    location: "Joshimath, Uttarakhand",
    risk: "Critical",
    supplies: "Food Packets, Medicines",
    quantity: 300,
    vehicle: "Rescue Vehicle 03",
    warehouse: "Joshimath Storage Centre",
    requestedBy: "Field Officer",
    requestedDate: "2026-12-19",
    status: "Approved",
    description:
      "Priority relief distribution for communities affected by extreme weather."
  },
  {
    id: "PLAN-004",
    community: "Tawang Community",
    location: "Tawang, Arunachal Pradesh",
    risk: "Medium",
    supplies: "Blankets, Winter Clothing",
    quantity: 100,
    vehicle: "Rescue Vehicle 04",
    warehouse: "Tawang Relief Centre",
    requestedBy: "Relief Coordinator",
    requestedDate: "2026-12-20",
    status: "Rejected",
    description:
      "Winter clothing distribution request requiring further resource verification."
  }
];

export default function Approval() {
  const [plans, setPlans] = useState(initialPlans);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(null);

  const updateStatus = (id, newStatus) => {
    setPlans((prevPlans) =>
      prevPlans.map((plan) =>
        plan.id === id
          ? { ...plan, status: newStatus }
          : plan
      )
    );

    setSelectedPlan(null);
  };

  const filteredPlans = plans.filter((plan) => {
    const matchesFilter =
      filter === "All" || plan.status === filter;

    const matchesSearch =
      plan.community.toLowerCase().includes(search.toLowerCase()) ||
      plan.location.toLowerCase().includes(search.toLowerCase()) ||
      plan.id.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const pendingCount = plans.filter(
    (plan) => plan.status === "Pending"
  ).length;

  const approvedCount = plans.filter(
    (plan) => plan.status === "Approved"
  ).length;

  const rejectedCount = plans.filter(
    (plan) => plan.status === "Rejected"
  ).length;

  const getRiskClass = (risk) => {
    switch (risk) {
      case "Critical":
        return "risk-critical";
      case "High":
        return "risk-high";
      case "Medium":
        return "risk-medium";
      default:
        return "risk-low";
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Approved":
        return "status-approved";
      case "Rejected":
        return "status-rejected";
      default:
        return "status-pending";
    }
  };

  return (
    <Layout>
      <div className="approval-page">

        {/* Header */}
        <div className="page-header">
          <div>
            <h1>Relief Plan Approvals</h1>
            <p>
              Review, approve, and manage emergency relief
              distribution plans across Himalayan communities.
            </p>
          </div>

          <div className="approval-header-icon">
            <ClipboardCheck size={30} />
          </div>
        </div>

        {/* Statistics */}
        <div className="approval-stats">

          <div className="approval-stat-card">
            <div className="stat-icon pending-icon">
              <Clock size={23} />
            </div>
            <div>
              <h3>{pendingCount}</h3>
              <p>Pending Requests</p>
            </div>
          </div>

          <div className="approval-stat-card">
            <div className="stat-icon approved-icon">
              <CheckCircle size={23} />
            </div>
            <div>
              <h3>{approvedCount}</h3>
              <p>Approved Plans</p>
            </div>
          </div>

          <div className="approval-stat-card">
            <div className="stat-icon rejected-icon">
              <XCircle size={23} />
            </div>
            <div>
              <h3>{rejectedCount}</h3>
              <p>Rejected Plans</p>
            </div>
          </div>

          <div className="approval-stat-card">
            <div className="stat-icon total-icon">
              <Package size={23} />
            </div>
            <div>
              <h3>{plans.length}</h3>
              <p>Total Plans</p>
            </div>
          </div>

        </div>

        {/* Pending Alert */}
        {pendingCount > 0 && (
          <div className="approval-alert">
            <AlertTriangle size={20} />
            <span>
              {pendingCount} relief plan(s) are awaiting administrative approval.
            </span>
          </div>
        )}

        {/* Search and Filters */}
        <div className="approval-toolbar">

          <div className="approval-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search by plan ID, community or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="approval-filter">
            <Filter size={18} />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Plans</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

        </div>

        {/* Plans */}
        <div className="approval-section">

          <div className="section-heading">
            <div>
              <h2>Emergency Relief Requests</h2>
              <p>Review the details before making an approval decision.</p>
            </div>

            <span className="plan-count">
              {filteredPlans.length} Plans
            </span>
          </div>

          <div className="approval-table-wrapper">
            <table className="approval-table">

              <thead>
                <tr>
                  <th>Plan ID</th>
                  <th>Community</th>
                  <th>Risk Level</th>
                  <th>Supplies</th>
                  <th>Quantity</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredPlans.map((plan) => (
                  <tr key={plan.id}>

                    <td className="plan-id">{plan.id}</td>

                    <td>
                      <div className="community-cell">
                        <Users size={17} />
                        <div>
                          <strong>{plan.community}</strong>
                          <small>{plan.location}</small>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className={`risk-badge ${getRiskClass(plan.risk)}`}>
                        {plan.risk}
                      </span>
                    </td>

                    <td>{plan.supplies}</td>

                    <td>{plan.quantity}</td>

                    <td>
                      <span className={`status-badge ${getStatusClass(plan.status)}`}>
                        {plan.status}
                      </span>
                    </td>

                    <td>
                      <div className="approval-actions">

                        <button
                          className="view-btn"
                          title="View Details"
                          onClick={() => setSelectedPlan(plan)}
                        >
                          <Eye size={17} />
                        </button>

                        {plan.status === "Pending" && (
                          <>
                            <button
                              className="approve-btn"
                              title="Approve Plan"
                              onClick={() =>
                                updateStatus(plan.id, "Approved")
                              }
                            >
                              <CheckCircle size={17} />
                            </button>

                            <button
                              className="reject-btn"
                              title="Reject Plan"
                              onClick={() =>
                                updateStatus(plan.id, "Rejected")
                              }
                            >
                              <XCircle size={17} />
                            </button>
                          </>
                        )}

                      </div>
                    </td>

                  </tr>
                ))}

                {filteredPlans.length === 0 && (
                  <tr>
                    <td colSpan="7" className="empty-state">
                      No relief plans found.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>
        </div>

        {/* Plan Details Modal */}
        {selectedPlan && (
          <div
            className="approval-modal-overlay"
            onClick={() => setSelectedPlan(null)}
          >
            <div
              className="approval-modal"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="modal-header">
                <div>
                  <h2>Relief Plan Details</h2>
                  <p>{selectedPlan.id}</p>
                </div>

                <button
                  className="modal-close"
                  onClick={() => setSelectedPlan(null)}
                >
                  <XCircle size={23} />
                </button>
              </div>

              <div className="modal-body">

                <div className="detail-row">
                  <span>Community</span>
                  <strong>{selectedPlan.community}</strong>
                </div>

                <div className="detail-row">
                  <span>Location</span>
                  <strong>
                    <MapPin size={15} />
                    {selectedPlan.location}
                  </strong>
                </div>

                <div className="detail-row">
                  <span>Risk Level</span>
                  <span className={`risk-badge ${getRiskClass(selectedPlan.risk)}`}>
                    {selectedPlan.risk}
                  </span>
                </div>

                <div className="detail-row">
                  <span>Required Supplies</span>
                  <strong>{selectedPlan.supplies}</strong>
                </div>

                <div className="detail-row">
                  <span>Quantity</span>
                  <strong>{selectedPlan.quantity} Units</strong>
                </div>

                <div className="detail-row">
                  <span>Assigned Vehicle</span>
                  <strong>
                    <Truck size={16} />
                    {selectedPlan.vehicle}
                  </strong>
                </div>

                <div className="detail-row">
                  <span>Warehouse</span>
                  <strong>{selectedPlan.warehouse}</strong>
                </div>

                <div className="detail-row">
                  <span>Requested By</span>
                  <strong>{selectedPlan.requestedBy}</strong>
                </div>

                <div className="detail-row">
                  <span>Requested Date</span>
                  <strong>{selectedPlan.requestedDate}</strong>
                </div>

                <div className="detail-row">
                  <span>Status</span>
                  <span className={`status-badge ${getStatusClass(selectedPlan.status)}`}>
                    {selectedPlan.status}
                  </span>
                </div>

                <div className="plan-description">
                  <strong>Request Description</strong>
                  <p>{selectedPlan.description}</p>
                </div>

              </div>

              {selectedPlan.status === "Pending" && (
                <div className="modal-actions">

                  <button
                    className="modal-approve-btn"
                    onClick={() =>
                      updateStatus(selectedPlan.id, "Approved")
                    }
                  >
                    <CheckCircle size={18} />
                    Approve Plan
                  </button>

                  <button
                    className="modal-reject-btn"
                    onClick={() =>
                      updateStatus(selectedPlan.id, "Rejected")
                    }
                  >
                    <XCircle size={18} />
                    Reject Plan
                  </button>

                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </Layout>
  );
}
