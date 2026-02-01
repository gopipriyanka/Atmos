import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import PulseChart from "../components/PulseChart";
import socket from "../socket";
import axios from "axios";
import "../styles/Dashboard.css";

function ManagerDashboard() {
  const [pulseData, setPulseData] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  // Fetch initial analytics
  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:5000/api/pulse/analytics", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setPulseData(res.data))
      .catch((err) => console.error("Analytics error:", err));
  }, []);

  // Live updates
  useEffect(() => {
    socket.on("pulse_update", (data) => {
      setPulseData(data);
    });

    return () => socket.off("pulse_update");
  }, []);

  return (
    <div className="dashboard-content">
  {/* HEADER */}
  <div className="dashboard-header">
    <div>
      <h2 className="dashboard-title">Manager Dashboard</h2>
      <p className="dashboard-subtitle">
        Live employee pulse analytics
      </p>
    </div>

    <button className="logout-btn" onClick={handleLogout}>
      Logout
    </button>
  </div>

  {/* ANALYTICS CARD */}
  <div className="analytics-card">
    <h3 className="analytics-title">
      Employee Pulse Score Distribution
    </h3>

    {pulseData ? (
      <PulseChart pulseData={pulseData} />
    ) : (
      <p className="loading-text">Loading pulse analytics...</p>
    )}
  </div>
</div>
  );
}

export default ManagerDashboard;
