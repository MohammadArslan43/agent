// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AuthForm from "./Pages/Login";
import Sidebar from "./Component/Sidebar";
import Header from "./Component/Header";
import InsightsPage from "./Pages/InsightsPage";
import AssetsPage from "./Pages/AssetsPage";
import ObjectsPage from "./Pages/ObjectsPage";
import PoliciesPage from "./Pages/PoliciesPage";
import ScannerPage from "./Pages/ScannerPage";
import LogsPage from "./Pages/LogsPage";
import ThreatsPage from "./Pages/ThreatsPage";

function DashboardLayout() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1, padding: "20px" }}>
        <Header />
        <Routes>
          <Route path="/insights/:tab" element={<InsightsPage />} />
          <Route path="/assets/:tab" element={<AssetsPage />} />
          <Route path="/objects/:tab" element={<ObjectsPage />} />
          <Route path="/policies/:tab" element={<PoliciesPage />} />
          <Route path="/scanner/:tab" element={<ScannerPage />} />
          <Route path="/logs/:tab" element={<LogsPage />} />
          <Route path="/assets/threats" element={<ThreatsPage />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthForm />} />
        <Route path="/*" element={<DashboardLayout />} />
      </Routes>
    </Router>
  );
}

export default App;
