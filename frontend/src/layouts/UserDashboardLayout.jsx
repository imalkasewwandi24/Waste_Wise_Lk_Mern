import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const UserDashboardLayout = () => {
  const [header, setHeader] = React.useState({
    title: "Dashboard",
    subtitle: "Welcome to your dashboard",
  });

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-grow-1 p-4">
        {/* Dynamic Header */}
        <Header title={header.title} subtitle={header.subtitle} />

        {/* Pages inside dashboard */}
        <Outlet context={{ setHeader }} />
      </div>
    </div>
  );
};

export default UserDashboardLayout;
