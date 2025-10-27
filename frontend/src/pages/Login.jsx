import React, { useState } from "react";
import API from "../api/axios";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error,setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
    const res = await API.post("/auth/login", form);
    localStorage.setItem("token", res.data.token);
    navigate("/dashboard");
    } catch (error) {
      if (error.response?.status === 401) {
      setError("Incorrect email or password");
      } else {
      setError("An unexpected error occurred. Please try again.");
      }
      console.error(error);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-zinc-900">
      <form onSubmit={handleSubmit} className="bg-zinc-800 p-8 rounded-xl shadow-md w-80">
        <h2 className="text-xl text-white font-semibold text-center mb-4">Login</h2>
        <input type="email" placeholder="Email" className="input" onChange={(e) => setForm({ ...form, email: e.target.value })} required/>
        <input type="password" placeholder="Password" className="input" onChange={(e) => setForm({ ...form, password: e.target.value })} required/>
        <button className="btn-primary w-full mt-4">Login</button>
        <Link className="text-blue-700" to="/register">New user? Register</Link>
      {error && <p className="text-red-500 text-sm text-center mb-2">{error}</p>}
      </form>
    </div>
  );
};
export default Login;
