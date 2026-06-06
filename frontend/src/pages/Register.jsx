import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import loginBg from "../assets/login.jpg";
function Register() {
  const [formData, setFormData] = useState({
  company_name: "",
  email: "",
  password: "",
});

const navigate = useNavigate();
const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};
const handleRegister = async () => {
  try {
    await axios.post(
      "http://localhost:5000/api/register",
      formData
    );

    alert("Registration Successful!");

    navigate("/");
  } catch (error) {
    console.error(error);
    alert("Registration Failed");
  }
};
  return (
    <div
  className="min-h-screen flex items-center justify-center bg-cover bg-center"
  style={{
    backgroundImage: `url(${loginBg})`,
  }}
>
      <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg w-96">
        <h1 className="text-3xl font-bold text-center text-green-600 mb-6">
          Create Account
        </h1>

       <input
  type="text"
  name="company_name"
  placeholder="Company Name"
  value={formData.company_name}
  onChange={handleChange}
  className="w-full border border-gray-300 rounded-lg p-3 mb-4"
/>

        <input
  type="email"
  name="email"
  placeholder="Email"
  value={formData.email}
  onChange={handleChange}
  className="w-full border border-gray-300 rounded-lg p-3 mb-4"
/>

        <input
  type="password"
  name="password"
  placeholder="Password"
  value={formData.password}
  onChange={handleChange}
  className="w-full border border-gray-300 rounded-lg p-3 mb-4"
/>

        <button onClick={handleRegister}
  className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
>
  Register
        </button>
        <p className="text-center mt-4 text-gray-600">
  Already have an account?
  <Link
    to="/"
    className="text-green-600 ml-1 font-semibold"
  >
    Login
  </Link>
</p>
      </div>
    </div>
  );
}

export default Register;