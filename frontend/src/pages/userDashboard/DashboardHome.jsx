import React, { useEffect } from "react";
import { useOutletContext } from "react-router-dom";

const DashboardHome = () => {
  const { setHeader } = useOutletContext();

  useEffect(() => {
    setHeader({
      title: "Dashboard Home",
      subtitle: "Overview of your account",
    });
  }, [setHeader]);

  return (
    <div>
      <h4>Welcome back, User 👋</h4>
      <p>This is your dashboard overview.</p>
    </div>
  );
};

export default DashboardHome;
