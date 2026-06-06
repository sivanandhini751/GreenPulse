import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function HistoryChart({ history }) {
  const data = {
    labels: history.map((item) => item.month),
    datasets: [
      {
        label: "Monthly CO₂ Emissions",
       data: history.map((item) =>
  Number(item.total_co2 || item.totalCO2 || 0)
),
        tension: 0.3,
      },
    ],
  };

  return <Line data={data} />;
}

export default HistoryChart;