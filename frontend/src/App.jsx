import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Services from "./pages/Service";
import SignUp from "./pages/SignUp";
import About from "./pages/About";
import Footer from "./components/Footer";
import Contact from "./pages/Contact";
import SignIn from "./pages/SignIn";
import UserDashboardLayout from "./layouts/UserDashboardLayout";
import DashboardHome from "./pages/userDashboard/DashboardHome";

function AppContent() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/user-dashboard");

  return (
    <>
      {!isDashboard && <Navbar />}

      <div className="pt-0">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Dashboard routes */}
          <Route path="/user-dashboard" element={<UserDashboardLayout />}>
            <Route index element={<DashboardHome />} />
            {/* later: <Route path="settings" element={<DashboardSettings />} /> */}
          </Route>
        </Routes>
      </div>

      {!isDashboard && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
