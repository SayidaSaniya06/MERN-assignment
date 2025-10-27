import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Agents from "./pages/Agents";
import UploadList from "./pages/UploadList";
import AgentData from "./pages/AgentData";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/upload" element={<UploadList />} />
        <Route path="/agentdata" element={<AgentData />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
