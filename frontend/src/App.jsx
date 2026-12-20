
import { Routes, Route } from "react-router-dom";
import "./App.css";

import Dashboard from "./pages/Dashboard";
import Incidents from "./pages/Incidents";
import Risk from "./pages/Risk";
import Resources from "./pages/Resources";
import DeliveryRoutes from "./pages/DeliveryRoutes";
import ScenarioSimulator from "./pages/ScenarioSimulator";
import Approvals from "./pages/Approvals";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/incidents" element={<Incidents />} />
      <Route path="/risk" element={<Risk />} />
      <Route path="/resources" element={<Resources />} />
      <Route path="/routes" element={<DeliveryRoutes />} />
      <Route path="/simulation" element={<ScenarioSimulator />} />
      <Route path="/approvals" element={<Approvals />} />
    </Routes>
  );
}

export default App;