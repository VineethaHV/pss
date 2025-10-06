import React, { useState, useEffect } from "react";
import { api, getAuthHeaders } from "../api/api";

interface Appointment {
  appointment_id: number;
  patientid: number;
  date: string;
  time: string;
  reason: string;
}

interface Patient {
  patientid: number;
  first_name: string;
  last_name: string;
}

const Appointments: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [form, setForm] = useState<Partial<Appointment>>({});
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const fetchAppointments = async () => {
    try {
      const res = await api.get("/appointments", { headers: getAuthHeaders() });
      setAppointments(res.data);
    } catch {
      setError("Could not fetch appointments");
    }
  };

  const fetchPatients = async () => {
    try {
      const res = await api.get("/patients", { headers: getAuthHeaders() });
      setPatients(res.data);
    } catch {
      setError("Could not fetch patients");
    }
  };

  useEffect(() => {
    fetchAppointments();
    fetchPatients();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      if (editingId) {
        await api.put(`/appointments/${editingId}`, form, { headers: getAuthHeaders() });
        setEditingId(null);
      } else {
        await api.post("/appointments", form, { headers: getAuthHeaders() });
      }
      setForm({});
      fetchAppointments();
    } catch {
      setError("Error saving appointment");
    }
  };

  const handleEdit = (a: Appointment) => {
    setEditingId(a.appointment_id);
    setForm(a);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this appointment?")) return;
    try {
      await api.delete(`/appointments/${id}`, { headers: getAuthHeaders() });
      fetchAppointments();
    } catch {
      setError("Error deleting appointment");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <h2>Appointments</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <select
          name="patientid"
          value={form.patientid || ""}
          onChange={handleChange}
          required
          style={{ marginRight: 8 }}
        >
          <option value="">Patient</option>
          {patients.map(p => (
            <option key={p.patientid} value={p.patientid}>
              {p.first_name} {p.last_name}
            </option>
          ))}
        </select>
        <input
          name="date"
          type="date"
          value={form.date || ""}
          onChange={handleChange}
          required
          style={{ marginRight: 8 }}
        />
        <input
          name="time"
          type="time"
          value={form.time || ""}
          onChange={handleChange}
          required
          style={{ marginRight: 8 }}
        />
        <input
          name="reason"
          placeholder="Reason"
          value={form.reason || ""}
          onChange={handleChange}
          required
          style={{ marginRight: 8 }}
        />
        <button type="submit">{editingId ? "Update" : "Add"}</button>
      </form>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <table border={1} cellPadding={8} cellSpacing={0} style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Patient</th><th>Date</th><th>Time</th><th>Reason</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map(a => {
            const patient = patients.find(p => p.patientid === a.patientid);
            return (
              <tr key={a.appointment_id}>
                <td>{patient ? `${patient.first_name} ${patient.last_name}` : a.patientid}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td>{a.reason}</td>
                <td>
                  <button onClick={() => handleEdit(a)}>Edit</button>
                  <button onClick={() => handleDelete(a.appointment_id)} style={{ marginLeft: 8 }}>Delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Appointments;