import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import companyBg from "../assets/company.jpg";

function CompanyForm() {
  const navigate = useNavigate();
  const [company, setCompany] = useState({
    companyName: "",
    industryType: "",
    location: "",
    employees: "",
  });

  const handleChange = (e) => {
    setCompany({
      ...company,
      [e.target.name]: e.target.value,
    });
  };
const handleSubmit = async () => {
  try {
    await axios.post(
      "http://localhost:5000/api/company",
      company
    );

   localStorage.setItem(
  "greenpulseCompany",
  JSON.stringify(company)
);

alert("Company Details Saved!");

navigate("/carbon");
  } catch (error) {
    console.error(error);
    alert("Failed to save company details");
  }
};
  

  return (
   <div
  className="min-h-screen flex justify-center items-center bg-cover bg-center"
  style={{
    backgroundImage: `url(${companyBg})`,
  }}
>
      <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg w-[500px]">
        <h1 className="text-3xl font-bold text-green-600 mb-6 text-center">
          Company Information
        </h1>

        <input
          type="text"
          name="companyName"
          placeholder="Company Name"
          className="w-full border p-3 rounded-lg mb-4"
          onChange={handleChange}
        />

        <input
          type="text"
          name="industryType"
          placeholder="Industry Type"
          className="w-full border p-3 rounded-lg mb-4"
          onChange={handleChange}
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          className="w-full border p-3 rounded-lg mb-4"
          onChange={handleChange}
        />

        <input
          type="number"
          name="employees"
          placeholder="Number of Employees"
          className="w-full border p-3 rounded-lg mb-4"
          onChange={handleChange}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-green-600 text-white py-3 rounded-lg"
        >
          Save Company Details
        </button>
      </div>
    </div>
  );
}

export default CompanyForm;