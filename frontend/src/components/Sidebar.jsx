import React from "react";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { IoPeopleSharp } from "react-icons/io5";
import { RiFolderUploadFill } from "react-icons/ri";
import { VscPreview } from "react-icons/vsc";

export default function Sidebar() {
  return (
    <div className="w-60 bg-gray-800 text-white min-h-screen p-4">
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
      <ul className="space-y-3">
        <li><Link to="/dashboard" className="hover:text-blue-400 flex items-center"> <FaHome className="mr-2" /> Home</Link></li>
        <li><Link to="/agents" className="hover:text-blue-400 flex items-center"> <IoPeopleSharp className="mr-2" /> Manage Agents</Link></li>
        <li><Link to="/upload" className="hover:text-blue-400 flex items-center"> <RiFolderUploadFill className="mr-2"/> Upload Lists</Link></li>
        <li><Link to="/agentdata" className="hover:text-blue-400 flex items-center"> <VscPreview className="mr-2"/> View Agent Data</Link></li>
      </ul>
    </div>
  );
}
