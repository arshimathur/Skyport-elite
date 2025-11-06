import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./App.css";

import TopBar from "./app/layout/TopBar";
import NavTabs from "./app/layout/NavTabs";

import CommandCenter from "./app/pages/CommandCenter";
import FlightOps from "./app/pages/FlightOps";
import GateControl from "./app/pages/GateControl";
import PassengerHub from "./app/pages/PassengerHub";
import CrewManagement from "./app/pages/CrewManagement";
import Analytics from "./app/pages/Analytics";

export default function App() {
  const location = useLocation();

  return (
    <div className="App">
      <TopBar />
      <NavTabs pathname={location.pathname} />

      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<CommandCenter />} />
        <Route path="/flight-ops" element={<FlightOps />} />
        <Route path="/gate-control" element={<GateControl />} />
        <Route path="/passenger-hub" element={<PassengerHub />} />
        <Route path="/crew-management" element={<CrewManagement />} />
        <Route path="/analytics" element={<Analytics />} />
      </Routes>
    </div>
  );
}
