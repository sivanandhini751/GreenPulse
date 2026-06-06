import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import loginBg from "../assets/login.jpg";
function Login() {
  const [formData, setFormData] = useState({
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
const handleLogin = async () => {
  try {
    const response = await axios.post(
      "http://localhost:5000/api/login",
      formData
    );
    console.log(response.data);
    localStorage.setItem(
  "greenpulseUser",
  JSON.stringify(response.data.user)
);
    alert(response.data.message);

   navigate("/company");
  } catch (error) {
    console.error(error);

    if (error.response) {
      alert(error.response.data.message);
    } else {
      alert("Login Failed");
    }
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
          GreenPulse
        </h1>

        <input
  type="email"
  name="email"
  value={formData.email}
  onChange={handleChange}
  placeholder="Enter Email"
  className="w-full border border-gray-300 rounded-lg p-3 mb-4"
/>

       <input
  type="password"
  name="password"
  value={formData.password}
  onChange={handleChange}
  placeholder="Enter Password"
  className="w-full border border-gray-300 rounded-lg p-3 mb-4"
/>

        <button
         onClick={handleLogin}
  className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
>
  Login
        </button>

        <p className="text-center mt-4 text-gray-600">
          Don't have an account?
         <Link
  to="/register"
  className="text-green-600 ml-1 font-semibold"
>
  Register
</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;