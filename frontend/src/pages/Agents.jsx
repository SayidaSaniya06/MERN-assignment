import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import API from "../api/axios";

export default function Agents() {
  const [agents, setAgents] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", mobile: "", countryCode: "", password: "" });

  useEffect(() => { fetchAgents(); }, []);
  const fetchAgents = async () => {
    const res = await API.get("/agents/list");
    setAgents(res.data);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
   try {
     await API.post("/agents/add", form);
    //  console.log(form)
    fetchAgents();
    setForm({ name: "", email: "", mobile: "", countryCode: "", password: "" });
   } catch (error) {
    console.log("Error response:", error.response.data);
    alert(error.response.data.msg); 
   }
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6">
        <h2 className="text-xl font-bold mb-4">Manage Agents</h2>
        <form onSubmit={handleAdd} className="flex gap-2 mb-4">
          <input placeholder="Name" value={form.name} className="input" onChange={(e) => setForm({ ...form, name: e.target.value })} required/>
          <input placeholder="Email" value={form.email} className="input" onChange={(e) => setForm({ ...form, email: e.target.value })} required/>
          <input placeholder="Country Code" value={form.countryCode} className="input w-20" onChange={(e) => setForm({ ...form, countryCode: e.target.value })} required/>
          <input placeholder="Phone" value={form.mobile} className="input" onChange={(e) => setForm({ ...form, mobile: e.target.value })} required/>
          <input placeholder="Password" value={form.password} type="password" className="input" onChange={(e) => setForm({ ...form, password: e.target.value })} required/>
          <button className="sm:px-6 md:px-3 btn-primary">Add</button>
        </form>
        <table className="w-full border">
          <thead><tr className="bg-gray-100"><th>Name</th><th>Email</th><th>Phone</th></tr></thead>
          <tbody>
            {agents.map((a) => (
              <tr key={a._id} className="text-center border-t">
                <td>{a.name}</td>
                <td>{a.email}</td>
                <td>{a.countryCode} {a.mobile}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
