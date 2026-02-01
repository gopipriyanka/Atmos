import { useNavigate } from "react-router-dom";
import socket from "../socket";
import "../styles/Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1️⃣ Clear auth data
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");

    // 2️⃣ Disconnect socket
    socket.disconnect();

    // 3️⃣ Redirect to login
    navigate("/");
  };

  return (
    <div className="navbar">
      <h3 className="navbar-title">Pulse & Kudos System</h3>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Navbar;
