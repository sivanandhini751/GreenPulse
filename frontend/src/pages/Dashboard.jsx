import { useState, useEffect } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import EmissionChart from "../components/EmissionChart";
import HistoryChart from "../components/HistoryChart";
import { useNavigate } from "react-router-dom";
import dashboardBg from "../assets/dashboard.jpg";
function Dashboard() {

  const user = JSON.parse(
  localStorage.getItem("greenpulseUser")
);
const company = JSON.parse(
  localStorage.getItem("greenpulseCompany")
) || {};
if (!user) {
  return null;
}
   const navigate = useNavigate();

  
   const handleLogout = () => {
    localStorage.removeItem("greenpulseUser");
    navigate("/");
  };
 const downloadPDF = () => {
  const doc = new jsPDF();

  const currentDate = new Date().toLocaleDateString();

  // Title
  doc.setFontSize(20);
  doc.text("GreenPulse Sustainability Report", 20, 20);

  // Company Info
  doc.setFontSize(12);
  doc.text(`Company: ${user.company_name}`, 20, 40);
  doc.text(`Generated On: ${currentDate}`, 20, 50);

  // Summary Table
  autoTable(doc, {
    startY: 65,
    head: [["Metric", "Value"]],
    body: [
      ["Carbon Score", `${carbonScore}/100`],
      ["Total CO2 Emission", `${totalCO2.toFixed(2)} kg`],
      ["Sustainability Status", status],
    ],
  });

  // Recommendations Section
  doc.setFontSize(14);
  doc.text(
    "Sustainability Recommendations",
    20,
    doc.lastAutoTable.finalY + 15
  );

  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 20,
    head: [["Recommendation"]],
    body: recommendations.map((item) => [item]),
  });

  doc.save("GreenPulse_Report.pdf");
};
  const [result, setResult] = useState({});
  const [history, setHistory] = useState([]);
  useEffect(() => {
  fetchHistory();
}, []);
const fetchHistory = async () => {
  try {
    const response = await axios.get(
      "http://localhost:5000/api/carbon"
    );

    setHistory(response.data);

    if (response.data.length > 0) {
      setResult(response.data[0]);
    }
  } catch (error) {
    console.error(error);
  }
};
const carbonScore =
  result.carbon_score || result.carbonScore || 0;

const totalCO2 =
  Number(result.total_co2 || result.totalCO2 || 0);

 
  const status = result.status || "No Data";

  
  const recommendations = [];

// Electricity
if (Number(result.electricity) > 100) {
 recommendations.push(
  `Electricity consumption (${result.electricity} kWh) is relatively high. Consider LED lighting, smart meters, and energy-efficient equipment.`
);
}

// Diesel
if (Number(result.diesel) > 30) {
  recommendations.push(
    ` Diesel usage (${result.diesel} L) contributes significantly to carbon emissions. Optimize transportation routes and reduce vehicle idle time.`
  );
}

// Petrol
if (Number(result.petrol) > 20) {
  recommendations.push(
    `Petrol consumption (${result.petrol} L) is above the recommended level. Consider ride-sharing or electric vehicle alternatives.`
  );
}

// Water
if (Number(result.water) > 50) {
  recommendations.push(
    `Water consumption (${result.water} KL) is high. Implement rainwater harvesting and leak detection systems.`
  );
}

// Waste
if (Number(result.waste) > 50) {
  recommendations.push(
    `Waste generation (${result.waste} kg) is considerable. Improve recycling and waste segregation practices.`
  );
}

// Carbon Score
if (carbonScore < 60) {
  recommendations.push(
    "Carbon score is low. Immediate sustainability improvements are recommended."
  );
} else if (carbonScore < 80) {
  recommendations.push(
    "Carbon score is moderate. Focus on reducing energy and fuel consumption."
  );
} else {
  recommendations.push(
    "Excellent sustainability performance. Continue maintaining current practices."
  );
}

  return (
    <div
  className="min-h-screen p-8 bg-cover bg-center"
  style={{
    backgroundImage: `url(${dashboardBg})`,
  }}
>
    <div className="text-center mb-10">
  <h1 className="text-4xl font-bold text-green-600">
    GreenPulse Dashboard
  </h1>

  <p className="text-gray-600 mt-2">
    Welcome, {user.company_name}
  </p>
  <div className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg mt-6 max-w-xl mx-auto">
  <h2 className="text-xl font-bold text-green-600 mb-3">
    Company Profile
  </h2>

  <p><strong>Company:</strong> {company.companyName}</p>
  <p><strong>Industry:</strong> {company.industryType}</p>
  <p><strong>Location:</strong> {company.location}</p>
  <p><strong>Employees:</strong> {company.employees}</p>
</div>

  <button
    onClick={handleLogout}
    className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
  >
    Logout
  </button>
  <button
  onClick={downloadPDF}
  className="mt-4 ml-3 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
>
  Download PDF Report
</button>
</div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-lg font-semibold text-gray-600">
            Carbon Score
          </h2>
          <p className="text-4xl font-bold text-green-600 mt-3">
            {carbonScore}/100
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-lg font-semibold text-gray-600">
            Total CO₂ Emission
          </h2>
          <p className="text-4xl font-bold text-red-500 mt-3">
            {totalCO2.toFixed(2)} kg
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-lg font-semibold text-gray-600">
            Sustainability Status
          </h2>
          <p className="text-4xl font-bold text-blue-500 mt-3">
            {status}
          </p>
        </div>
      </div>
<div className="bg-white p-6 rounded-2xl shadow-lg mt-8">
  <h2 className="text-2xl font-bold text-green-600 mb-4">
    Emission Breakdown
  </h2>

  <EmissionChart
    electricity={result.electricity || 0}
    diesel={result.diesel || 0}
    petrol={result.petrol || 0}
  />
</div>
      <div className="bg-white p-6 rounded-2xl shadow-lg mt-8">
        <h2 className="text-2xl font-bold text-green-600 mb-4">
          Smart Recommendations
        </h2>

       <div className="space-y-3">
  {recommendations.map((item, index) => (
    <div
      key={index}
      className="bg-green-50 border border-green-200 p-4 rounded-lg"
    >
      {item}
    </div>
  ))}
</div>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-lg mt-8">
  <h2 className="text-2xl font-bold text-green-600 mb-4">
    Monthly Emission Trend
  </h2>

  <HistoryChart history={history} />
</div>
      <div className="bg-white p-6 rounded-2xl shadow-lg mt-8">
  <h2 className="text-2xl font-bold text-green-600 mb-4">
    Monthly History
  </h2>

  <table className="w-full border-collapse">
    <thead>
      <tr>
        <th className="border p-2">Month</th>
        <th className="border p-2">CO₂ (kg)</th>
        <th className="border p-2">Score</th>
      </tr>
    </thead>

    <tbody>
      {history.map((item, index) => (
        <tr key={index}>
          <td className="border p-2">{item.month}</td>
         <td className="border p-2">
  {Number(item.total_co2).toFixed(2)}
</td>

<td className="border p-2">
  {item.carbon_score}
</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
    </div>
  );
}

export default Dashboard;