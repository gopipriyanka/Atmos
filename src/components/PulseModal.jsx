import { useState } from "react";
import axios from "axios";
// import "../styles/Modal.css";

function PulseModal({ onClose }) {
  const [score, setScore] = useState(3);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  const submitPulse = async () => {
    try {
      setLoading(true);

      await axios.post(
        "http://localhost:5000/api/pulse",
        {
          score: Number(score),
          comment,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      onClose();
    } catch (error) {
      console.error("Pulse submit failed:", error);
      alert("Failed to submit pulse");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Pulse Check</h3>

        <label>How are you feeling today?</label>
        <input
          type="range"
          min="1"
          max="5"
          value={score}
          onChange={(e) => setScore(e.target.value)}
        />
        <p>Score: {score}</p>

        <textarea
          placeholder="Optional comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <div className="modal-actions">
          <button onClick={submitPulse} disabled={loading}>
            {loading ? "Submitting..." : "Submit"}
          </button>
          <button className="secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default PulseModal;
