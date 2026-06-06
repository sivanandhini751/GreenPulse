import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import carbonBg from "../assets/carbon.jpg";

function CarbonForm() {
  const [data, setData] = useState({
    month: "",
    electricity: "",
    diesel: "",
    petrol: "",
    water: "",
    waste: "",
  });
  const navigate = useNavigate();

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
  const electricity = Number(data.electricity);
  const diesel = Number(data.diesel);
  const petrol = Number(data.petrol);

  const electricityCO2 = electricity * 0.82;
  const dieselCO2 = diesel * 2.68;
  const petrolCO2 = petrol * 2.31;

  const totalCO2 = electricityCO2 + dieselCO2 + petrolCO2;

  let carbonScore;

  if (totalCO2 < 1000) {
    carbonScore = 90;
  } else if (totalCO2 < 2000) {
    carbonScore = 75;
  } else if (totalCO2 < 3000) {
    carbonScore = 60;
  } else {
    carbonScore = 40;
  }

  let status;

  if (carbonScore >= 80) {
    status = "Excellent";
  } else if (carbonScore >= 60) {
    status = "Good";
  } else if (carbonScore >= 40) {
    status = "Average";
  } else {
    status = "Poor";
  }

  const resultData = {
  totalCO2,
  carbonScore,
  status,
  electricity,
  diesel,
  petrol,
  water: Number(data.water),
  waste: Number(data.waste),
};

  localStorage.setItem(
    "greenpulseResult",
    JSON.stringify(resultData)
  );
  try {
  await axios.post(
    "http://localhost:5000/api/carbon",
    {
      month: data.month,
      electricity,
      diesel,
      petrol,
      water: Number(data.water),
      waste: Number(data.waste),
      totalCO2,
      carbonScore,
      status,
    }
  );

  console.log("Data saved to PostgreSQL");
} catch (error) {
  console.error("Database save failed:", error);
}
 const history =
  JSON.parse(localStorage.getItem("greenpulseHistory")) || [];

// Check if month already exists
const existingIndex = history.findIndex(
  (item) => item.month === data.month
);

const newRecord = {
  month: data.month,
  totalCO2,
  carbonScore,
};

if (existingIndex !== -1) {
  history[existingIndex] = newRecord;
} else {
  history.push(newRecord);
}

localStorage.setItem(
  "greenpulseHistory",
  JSON.stringify(history)
);

localStorage.setItem(
  "greenpulseHistory",
  JSON.stringify(history)
);
  navigate("/dashboard");
};
  return (
    <div
  className="min-h-screen flex items-center justify-center bg-cover bg-center"
  style={{
    
      backgroundImage: `url(${carbonBg})`,
  }}
>
     <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg w-[550px]">
        <h1 className="text-3xl font-bold text-green-600 mb-6 text-center">
          Carbon Data Entry
        </h1>
        <select
  name="month"
  className="w-full border p-3 rounded-lg mb-4"
  onChange={handleChange}
>
  <option value="">Select Month</option>
  <option value="January">January</option>
  <option value="February">February</option>
  <option value="March">March</option>
  <option value="April">April</option>
  <option value="May">May</option>
  <option value="June">June</option>
  <option value="July">July</option>
  <option value="August">August</option>
  <option value="September">September</option>
  <option value="October">October</option>
  <option value="November">November</option>
  <option value="December">December</option>
</select>
        <input
          type="number"
          name="electricity"
          placeholder="Electricity Usage (kWh)"
          className="w-full border p-3 rounded-lg mb-4"
          onChange={handleChange}
        />

        <input
          type="number"
          name="diesel"
          placeholder="Diesel Usage (Liters)"
          className="w-full border p-3 rounded-lg mb-4"
          onChange={handleChange}
        />

        <input
          type="number"
          name="petrol"
          placeholder="Petrol Usage (Liters)"
          className="w-full border p-3 rounded-lg mb-4"
          onChange={handleChange}
        />

        <input
          type="number"
          name="water"
          placeholder="Water Usage (Liters)"
          className="w-full border p-3 rounded-lg mb-4"
          onChange={handleChange}
        />

        <input
          type="number"
          name="waste"
          placeholder="Waste Generated (kg)"
          className="w-full border p-3 rounded-lg mb-4"
          onChange={handleChange}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
        >
          Calculate Carbon Score
        </button>

        {result && (
          <div className="mt-6 p-4 bg-green-100 rounded-lg">
            <h2 className="text-xl font-bold text-green-700 mb-2">
              Results
            </h2>

            <p>
              <strong>Total CO₂ Emission:</strong>{" "}
              {result.totalCO2.toFixed(2)} kg
            </p>

            <p>
              <strong>Carbon Score:</strong>{" "}
              {result.carbonScore}/100
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {result.status}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default CarbonForm;