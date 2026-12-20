

import { useState } from "react";

import {
  ShieldAlert,
  Users,
  Snowflake,
  HeartPulse,
  Route,
  TrendingUp
} from "lucide-react";

import Layout from "../components/Layout";

import {
  locations,
  communities
} from "../data/Locations";

// Demonstration risk assessment factors.
// These are illustrative values, not live measurements.
const riskFactors = {
  LOC001: {
    snowfall: 95,
    affected: 90,
    roadDisruption: 85,
    medicalNeed: 80
  },

  LOC002: {
    snowfall: 80,
    affected: 75,
    roadDisruption: 70,
    medicalNeed: 65
  },

  LOC003: {
    snowfall: 65,
    affected: 60,
    roadDisruption: 45,
    medicalNeed: 50
  },

  LOC004: {
    snowfall: 50,
    affected: 45,
    roadDisruption: 35,
    medicalNeed: 35
  },

  LOC005: {
    snowfall: 20,
    affected: 25,
    roadDisruption: 15,
    medicalNeed: 20
  }
};

// Calculate risk score using weighted factors
function calculateRisk(community) {
  const score =
    community.snowfall * 0.30 +
    community.affected * 0.25 +
    community.roadDisruption * 0.25 +
    community.medicalNeed * 0.20;

  return Math.round(score);
}

// Classify risk based on score
function getRiskLevel(score) {
  if (score >= 75) return "Critical";
  if (score >= 50) return "High";
  if (score >= 25) return "Medium";
  return "Low";
}

export default function Risk() {

  const [sortByRisk, setSortByRisk] = useState(true);

  // Combine common location data, community data
  // and demonstration risk factors.
  const communityData = communities.map((community) => {

    const location = locations.find(
      (item) => item.id === community.locationId
    );

    const factors = riskFactors[community.locationId];

    if (!location || !factors) {
      return null;
    }

    const combinedData = {
      ...community,
      ...factors,
      name: location.name,
      district: location.district,
      state: location.state,
      latitude: location.latitude,
      longitude: location.longitude
    };

    const riskScore = calculateRisk(combinedData);

    return {
      ...combinedData,
      riskScore,
      riskLevel: getRiskLevel(riskScore)
    };

  }).filter(Boolean);

  // Sort locations by risk or alphabetically
  const sortedCommunities = [...communityData].sort((a, b) =>
    sortByRisk
      ? b.riskScore - a.riskScore
      : a.name.localeCompare(b.name)
  );

  // Risk category counts
  const criticalCount = communityData.filter(
    (c) => c.riskLevel === "Critical"
  ).length;

  const highCount = communityData.filter(
    (c) => c.riskLevel === "High"
  ).length;

  const mediumCount = communityData.filter(
    (c) => c.riskLevel === "Medium"
  ).length;

  const lowCount = communityData.filter(
    (c) => c.riskLevel === "Low"
  ).length;

  return (
    <Layout>
      <div className="risk-page">

        {/* Page Header */}
        <div className="page-header">

          <div>
            <h1>Community Risk Assessment</h1>

            <p>
              Identify Himalayan locations requiring urgent
              winter emergency assistance.
            </p>
          </div>

          <div className="risk-heading-icon">
            <ShieldAlert size={28} />
          </div>

        </div>

        {/* Risk Summary Cards */}
        <div className="risk-summary-grid">

          <div className="risk-summary-card critical-card">
            <ShieldAlert size={25} />
            <h3>Critical Risk</h3>
            <h2>{criticalCount}</h2>
            <p>Immediate attention</p>
          </div>

          <div className="risk-summary-card high-card">
            <TrendingUp size={25} />
            <h3>High Risk</h3>
            <h2>{highCount}</h2>
            <p>Urgent assistance needed</p>
          </div>

          <div className="risk-summary-card medium-card">
            <Users size={25} />
            <h3>Medium Risk</h3>
            <h2>{mediumCount}</h2>
            <p>Monitor conditions</p>
          </div>

          <div className="risk-summary-card low-card">
            <HeartPulse size={25} />
            <h3>Low Risk</h3>
            <h2>{lowCount}</h2>
            <p>Routine monitoring</p>
          </div>

        </div>

        {/* Risk Calculation Explanation */}
        <div className="risk-info-card">

          <h2>Risk Assessment Factors</h2>

          <p>
            The demonstration risk score is calculated using
            four weighted factors. Each factor is rated from
            0 to 100.
          </p>

          <div className="risk-factor-grid">

            <div>
              <Snowflake size={20} />
              <strong>Snowfall Intensity</strong>
              <span>30% weight</span>
            </div>

            <div>
              <Users size={20} />
              <strong>Population Impact</strong>
              <span>25% weight</span>
            </div>

            <div>
              <Route size={20} />
              <strong>Road Disruption</strong>
              <span>25% weight</span>
            </div>

            <div>
              <HeartPulse size={20} />
              <strong>Medical Need</strong>
              <span>20% weight</span>
            </div>

          </div>

        </div>

        {/* Community Risk Table */}
        <div className="risk-table-card">

          <div className="section-header">

            <h2>Himalayan Location Risk Rankings</h2>

            <button
              className="sort-btn"
              onClick={() => setSortByRisk(!sortByRisk)}
            >
              {sortByRisk ? "Sort by Name" : "Sort by Risk"}
            </button>

          </div>

          <div className="table-container">

            <table>

              <thead>
                <tr>
                  <th>Location</th>
                  <th>State</th>
                  <th>Population</th>
                  <th>Snowfall</th>
                  <th>Population Impact</th>
                  <th>Road Disruption</th>
                  <th>Medical Need</th>
                  <th>Risk Score</th>
                  <th>Risk Level</th>
                </tr>
              </thead>

              <tbody>

                {sortedCommunities.map((community) => (

                  <tr key={community.id}>

                    <td>
                      <strong>{community.name}</strong>
                      <br />
                      <small>{community.district}</small>
                    </td>

                    <td>{community.state}</td>

                    <td>
                      {community.population.toLocaleString("en-IN")}
                    </td>

                    <td>{community.snowfall}/100</td>

                    <td>{community.affected}/100</td>

                    <td>{community.roadDisruption}/100</td>

                    <td>{community.medicalNeed}/100</td>

                    <td>
                      <strong>{community.riskScore}/100</strong>
                    </td>

                    <td>
                      <span
                        className={`risk-badge ${community.riskLevel.toLowerCase()}`}
                      >
                        {community.riskLevel}
                      </span>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

        {/* Highest Risk Location */}
        {sortedCommunities.length > 0 && (

          <div className="highest-risk-card">

            <ShieldAlert size={25} />

            <div>

              <h3>Highest Priority Location</h3>

              <p>
                <strong>{sortedCommunities[0].name}, {sortedCommunities[0].state}</strong>
                {" "}has the highest calculated risk score of{" "}
                <strong>{sortedCommunities[0].riskScore}/100</strong>.
                It should be reviewed first by the emergency coordinator.
              </p>

            </div>

          </div>

        )}

        <p className="risk-disclaimer">
          Demonstration assessment using illustrative sample values.
          These scores are not live measurements or validated
          emergency predictions.
        </p>

      </div>
    </Layout>
  );
}
