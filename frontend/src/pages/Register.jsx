import React, { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/auth/create-admin", form);
    navigate("/");
  };

  return (
    <div className="flex items-center justify-center h-screen bg-zinc-900">
      <form onSubmit={handleSubmit} className="bg-zinc-800 p-8 rounded-xl shadow-md w-80">
        <h2 className="text-xl font-semibold text-white text-center mb-4">Register</h2>
        <input type="text" placeholder="Name" className="input" onChange={(e) => setForm({ ...form, name: e.target.value })} required/>
        <input type="email" placeholder="Email" className="input" onChange={(e) => setForm({ ...form, email: e.target.value })} required/>
        <input type="password" placeholder="Password" className="input" onChange={(e) => setForm({ ...form, password: e.target.value })} required/>
        <button className="btn-primary w-full mt-3">Register</button>
      </form>
    </div>
  );
};
export default Register;
