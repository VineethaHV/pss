import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav style={{ padding: "1rem", borderBottom: "1px solid #eee", marginBottom: "2rem" }}>
      <Link to="/patients" style={{ marginRight: "1rem" }}>Patients</Link>
      <Link to="/appointments" style={{ marginRight: "1rem" }}>Appointments</Link>
      {token ? (
        <button onClick={handleLogout}>Logout</button>
      ) : (
        <Link to="/login" style={{ marginLeft: "1rem" }}>Login</Link>
      )}
    </nav>
  );
};

export default Navbar;