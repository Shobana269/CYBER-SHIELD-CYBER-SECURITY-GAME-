import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import ErrorBoundary from "./components/ErrorBoundary";
import MalwareSimulation from "./MalwareSimulation";
import SecurityAlertSimulation from "./SecurityAlertSimulation";
import NetworkThreatSimulation from "./NetworkThreatSimulation";
import PhishingSimulation from "./PhishingSimulation";
import PasswordSimulation from "./PasswordSimulation";
import Leaderboard from "./pages/Leaderboard";
import Difficulty from "./pages/Difficulty";
import Game from "./pages/Game";
import Home from "./pages/Home";
import Result from "./pages/Result";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Home />} />
          <Route path="/difficulty" element={<Difficulty />} />
          <Route path="/game/:level" element={<Game />} />
          <Route path="/result" element={<Result />} />
          <Route path="/malware-simulation" element={<MalwareSimulation />} />
          <Route path="/security-alert-simulation" element={<SecurityAlertSimulation />} />
          <Route path="/network-threat-simulation" element={<NetworkThreatSimulation />} />
          <Route path="/phishing-simulation" element={<PhishingSimulation />} />
          <Route path="/password-simulation" element={<PasswordSimulation />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

export default App;