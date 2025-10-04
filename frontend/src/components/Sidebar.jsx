import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 bg-dark text-white vh-100"
      style={{ width: "240px" }}
    >
      <h3 className="mb-4">User Panel</h3>
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item">
          <Link
            to="/user-dashboard"
            className={`nav-link text-white ${
              isActive("/user-dashboard") ? "active bg-primary" : ""
            }`}
          >
            Dashboard
          </Link>
        </li>
        <li>
          <Link
            to="/user-dashboard/profile"
            className={`nav-link text-white ${
              isActive("/user-dashboard/profile") ? "active bg-primary" : ""
            }`}
          >
            Profile
          </Link>
        </li>
        <li>
          <Link
            to="/user-dashboard/settings"
            className={`nav-link text-white ${
              isActive("/user-dashboard/settings") ? "active bg-primary" : ""
            }`}
          >
            Settings
          </Link>
        </li>
        <li>
          <Link
            to="/user-dashboard/history"
            className={`nav-link text-white ${
              isActive("/user-dashboard/history") ? "active bg-primary" : ""
            }`}
          >
            History
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
