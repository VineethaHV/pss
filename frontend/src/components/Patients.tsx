import React, { useState, useEffect } from "react";
import { api, getAuthHeaders } from "../api/api";

interface Patient {
  patientid: number;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
}

const Patients: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [form, setForm] = useState<Partial<Patient>>({});
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const fetchPatients = async () => {
    try {
      const res = await api.get("/patients", { headers: getAuthHeaders() });
      setPatients(res.data);
    } catch (err) {
      setError("Could not fetch patients");
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      if (editingId) {
        await api.put(`/patients/${editingId}`, form, { headers: getAuthHeaders() });
        setEditingId(null);
      } else {
        await api.post("/patients", form, { headers: getAuthHeaders() });
      }
      setForm({});
      fetchPatients();
    } catch {
      setError("Error saving patient");
    }
  };

  const handleEdit = (p: Patient) => {
    setEditingId(p.patientid);
    setForm(p);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this patient?")) return;
    try {
      await api.delete(`/patients/${id}`, { headers: getAuthHeaders() });
      fetchPatients();
    } catch {
      setError("Error deleting patient");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <h2>Patients</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          name="first_name"
          placeholder="First Name"
          value={form.first_name || ""}
          onChange={handleChange}
          required
          style={{ marginRight: 8 }}
        />
        <input
          name="last_name"
          placeholder="Last Name"
          value={form.last_name || ""}
          onChange={handleChange}
          required
          style={{ marginRight: 8 }}
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email || ""}
          onChange={handleChange}
          required
          style={{ marginRight: 8 }}
        />
        <input
          name="phone"
          placeholder="Phone"
          value={form.phone || ""}
          onChange={handleChange}
          style={{ marginRight: 8 }}
        />
        <button type="submit">{editingId ? "Update" : "Add"}</button>
      </form>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <table border={1} cellPadding={8} cellSpacing={0} style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>First</th><th>Last</th><th>Email</th><th>Phone</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {patients.map(p => (
            <tr key={p.patientid}>
              <td>{p.first_name}</td>
              <td>{p.last_name}</td>
              <td>{p.email}</td>
              <td>{p.phone}</td>
              <td>
                <button onClick={() => handleEdit(p)}>Edit</button>
                <button onClick={() => handleDelete(p.patientid)} style={{ marginLeft: 8 }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Patients;