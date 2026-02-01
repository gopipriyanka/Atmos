import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function PulseChart({ pulseData }) {
  const chartData = {
    labels: ["1", "2", "3", "4", "5"],
    datasets: [
      {
        label: "Pulse Responses",
        data: [
          pulseData.score1 || 0,
          pulseData.score2 || 0,
          pulseData.score3 || 0,
          pulseData.score4 || 0,
          pulseData.score5 || 0,
        ],
        backgroundColor: "#4caf50",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
  };

  return (
    <div style={{ maxWidth: "600px", marginTop: "30px" }}>
      <h3>Employee Pulse Score Distribution</h3>
      <Bar data={chartData} options={options} />
      <p style={{ marginTop: "10px" }}>
        Average Score: <b>{pulseData.averageScore?.toFixed(2)}</b>
      </p>
      <p>Total Responses: <b>{pulseData.totalResponses}</b></p>
    </div>
  );
}

export default PulseChart;
