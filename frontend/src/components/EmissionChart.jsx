import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function EmissionChart({ electricity, diesel, petrol }) {
  const data = {
    labels: ["Electricity", "Diesel", "Petrol"],
    datasets: [
      {
        label: "CO₂ Contribution",
        data: [
          electricity * 0.82,
          diesel * 2.68,
          petrol * 2.31,
        ],
      },
    ],
  };

  return <Bar data={data} />;
}

export default EmissionChart;