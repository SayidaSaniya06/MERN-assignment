import Sidebar from "../components/Sidebar";
export default function Dashboard() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">Welcome to Admin Dashboard</h1>
        <p className="text-gray-600">Manage Agents, Upload Lists and View Distribution Data</p>
      </div>
    </div>
  );
}
