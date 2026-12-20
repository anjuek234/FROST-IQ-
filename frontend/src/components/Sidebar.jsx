import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Siren,
  ShieldAlert,
  Package,
  Map,
  GitBranch,
  ClipboardCheck
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Emergency Reports", path: "/incidents", icon: Siren },
  { name: "Community Risk", path: "/risk", icon: ShieldAlert },
  { name: "Resources", path: "/resources", icon: Package },
  { name: "Delivery Routes", path: "/routes", icon: Map },
  { name: "Scenario Simulator", path: "/simulation", icon: GitBranch },
  { name: "Plan Approval", path: "/approvals", icon: ClipboardCheck }
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">FROST-IQ</h2>

      <p className="menu-heading">MAIN MENU</p>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              to={item.path}
              key={item.name}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              <Icon size={18} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}