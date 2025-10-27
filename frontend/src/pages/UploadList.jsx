import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../api/axios";

export default function UploadList() {
  const [file, setFile] = useState(null);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a file first");
    
    if (!window.confirm("Uploading a new file will replace the current distributed list. Continue?"))
    return;
  
    const formData = new FormData();
    formData.append("file", file);
    await API.post("/tasks/upload", formData, { headers: { "Content-Type": "multipart/form-data" } });
    alert("CSV uploaded and distributed!");
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6">
        <h2 className="text-xl font-bold mb-4">Upload & Distribute Lists</h2>
        <form onSubmit={handleUpload}>
          <input type="file" accept=".csv,.xlsx,.xls" onChange={(e) => setFile(e.target.files[0])} className="mb-3" />
          <button className="btn-primary">Upload</button>
        </form>
      </div>
    </div>
  );
}
