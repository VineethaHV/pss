import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Patients from "./components/Patients";
import Appointments from "./components/Appointments";
import Login from "./components/Login";
import Navbar from "./components/Navbar";

function RequireAuth({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
}

const App: React.FC = () => (
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/patients" element={<RequireAuth><Patients /></RequireAuth>} />
      <Route path="/appointments" element={<RequireAuth><Appointments /></RequireAuth>} />
      <Route path="*" element={<Navigate to="/patients" />} />
    </Routes>
  </BrowserRouter>
);

export default App;