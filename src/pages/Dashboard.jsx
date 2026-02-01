import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import KudosFeed from "../components/KudosFeed";
import PulseModal from "../components/PulseModal"; // ⭐ IMPORT PULSE MODAL
import socket from "../socket";
import "../styles/Dashboard.css";

function Dashboard() {
  const [showPulseModal, setShowPulseModal] = useState(false);

  useEffect(() => {
    const onConnect = () => {
      console.log("✅ Socket connected:", socket.id);
    };
    const onConnectError = (error) => {
      console.error("❌ Socket connection error:", error.message);
    };

    socket.on("connect", onConnect);
    socket.on("connect_error", onConnectError);

    return () => {
      socket.off("connect", onConnect);
      socket.off("connect_error", onConnectError);
    };
  }, []);

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-main">
        <Navbar />
        <div className="dashboard-content">
          {/* DASHBOARD HEADER */}
          <div className="dashboard-header">
            <div>
              <h2 className="dashboard-title">Employee Dashboard</h2>
              <p className="dashboard-subtitle">
                Share how you’re feeling today
              </p>
            </div>
            <button
              className="pulse-btn"
              onClick={() => setShowPulseModal(true)}
            >
              Give Pulse
            </button>
          </div>

          {/* SUMMARY CARDS */}
          <div className="dashboard-cards">
            <div className="dashboard-card">
              <h3>Total Teams</h3>
              <p>5</p>
            </div>
            <div className="dashboard-card">
              <h3>Total Members</h3>
              <p>24</p>
            </div>
            <div className="dashboard-card">
              <h3>Kudos Given</h3>
              <p>128</p>
            </div>
          </div>

          {/* LIVE KUDOS FEED */}
          <div style={{ marginTop: "30px" }}>
            <KudosFeed />
          </div>

          {/* ⭐ RENDER PULSE MODAL WHEN TRUE */}
          {showPulseModal && (
            <PulseModal onClose={() => setShowPulseModal(false)} />
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
