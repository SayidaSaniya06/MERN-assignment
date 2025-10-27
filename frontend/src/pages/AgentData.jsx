import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import API from "../api/axios";

export default function AgentData() {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get("/tasks/list")
      .then((res) => {
        console.log("Hi")
        console.log(res);
        setData(res.data || [])
      }) 
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6">
        <h2 className="text-xl font-bold mb-4">Distributed Agent Data</h2>

        {data.length === 0 ? (
          <p className="text-gray-500">No distributed data found.</p>
        ) : (
          data.map((item, index) => (
            <div key={index} className="border rounded-lg p-4 mb-4 shadow-sm">
              <h3 className="font-semibold text-lg mb-2 text-blue-700">
                {item.agent?.name} ({item.agent?.email})
              </h3>
              <p className="text-sm text-gray-500 mb-2">
                {item.agent?.countryCode} {item.agent?.mobile}
              </p>

              <ul className="list-disc pl-6 text-gray-700">
                {(item.tasks || []).map((task, i) => (
                  <li key={i} className="mb-1">
                    <span className="font-medium">{task.firstName}</span> — {task.phone}  
                    <span className="italic text-gray-500"> ({task.notes})</span>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
