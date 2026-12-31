import { useEffect, useState } from "react";
import api from "./services/api";
import Login from "./pages/login";
import "./index.css";

const extractList = (resData, key) => {
  if (Array.isArray(resData)) return resData;
  if (Array.isArray(resData?.[key])) return resData[key];
  if (Array.isArray(resData?.data)) return resData.data;
  return [];
};

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [activeTab, setActiveTab] = useState("overview");

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  const [patientForm, setPatientForm] = useState({
    fullName: "",
    phone: "",
    bloodGroup: "",
  });

  const [doctorForm, setDoctorForm] = useState({
    fullName: "",
    specialization: "",
    consultationFee: "",
  });

  const [statusMsg, setStatusMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [pRes, dRes, aRes] = await Promise.all([
        api.get("/patients"),
        api.get("/doctors"),
        api.get("/appointments"),
      ]);
      setPatients(extractList(pRes.data, "patients"));
      setDoctors(extractList(dRes.data, "doctors"));
      setAppointments(extractList(aRes.data, "appointments"));
      setStatusMsg("");
    } catch (err) {
      setStatusMsg(err.response?.data?.message || "ഡാറ്റ ലോഡ് ചെയ്യാൻ കഴിഞ്ഞില്ല");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadDashboardData();
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken("");
  };

  const handleAddPatient = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg("");
    setSuccessMsg("");
    try {
      await api.post("/patients", {
        fullName: patientForm.fullName.trim(),
        phone: patientForm.phone.trim(),
        bloodGroup: patientForm.bloodGroup.trim(),
      });
      setPatientForm({ fullName: "", phone: "", bloodGroup: "" });
      setSuccessMsg("Patient ചേർത്തു!");
      await loadDashboardData();
    } catch (err) {
      setStatusMsg(err.response?.data?.message || "Patient ചേർക്കാൻ കഴിഞ്ഞില്ല");
    } finally {
      setSaving(false);
    }
  };

  const handleAddDoctor = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg("");
    setSuccessMsg("");
    try {
      await api.post("/doctors", {
        fullName: doctorForm.fullName.trim(),
        specialization: doctorForm.specialization.trim(),
        consultationFee: Number(doctorForm.consultationFee) || 0,
      });
      setDoctorForm({ fullName: "", specialization: "", consultationFee: "" });
      setSuccessMsg("Doctor ചേർത്തു!");
      await loadDashboardData();
    } catch (err) {
      setStatusMsg(err.response?.data?.message || "Doctor ചേർക്കാൻ കഴിഞ്ഞില്ല");
    } finally {
      setSaving(false);
    }
  };

  if (!token) {
    return (
      <Login
        onLoginSuccess={(newToken) => {
          localStorage.setItem("token", newToken);
          setToken(newToken);
        }}
      />
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">Hospital Admin</div>
        <button
          className={`nav-btn ${activeTab === "overview" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("overview");
            setSuccessMsg("");
          }}
        >
          Overview
        </button>
        <button
          className={`nav-btn ${activeTab === "patients" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("patients");
            setSuccessMsg("");
          }}
        >
          Patients ({patients.length})
        </button>
        <button
          className={`nav-btn ${activeTab === "doctors" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("doctors");
            setSuccessMsg("");
          }}
        >
          Doctors ({doctors.length})
        </button>
        <button
          className={`nav-btn ${activeTab === "appointments" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("appointments");
            setSuccessMsg("");
          }}
        >
          Appointments ({appointments.length})
        </button>
      </aside>

      <main className="main-area">
        <div className="topbar">
          <h1>Admin Dashboard</h1>
          <div style={{ display: "flex", gap: "10px" }}>
            <button className="btn btn-primary" onClick={loadDashboardData} disabled={loading}>
              {loading ? "Refreshing..." : "Refresh"}
            </button>
            <button className="btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        {statusMsg && <p className="error-text">{statusMsg}</p>}
        {successMsg && <p className="success-text">{successMsg}</p>}

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Total Patients</div>
            <div className="stat-value">{patients.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Total Doctors</div>
            <div className="stat-value">{doctors.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Appointments</div>
            <div className="stat-value">{appointments.length}</div>
          </div>
        </div>

        <section className="panel">
          {activeTab === "overview" && (
            <div style={{ color: "#475569", lineHeight: 1.7 }}>
              <strong>Summary:</strong> {patients.length} Patients · {doctors.length} Doctors ·{" "}
              {appointments.length} Appointments
            </div>
          )}
          

          {activeTab === "patients" && (
            <>
              <h2 className="section-title">Add Patient</h2>
              <form className="form-grid" onSubmit={handleAddPatient}>
                <input
                  className="input"
                  placeholder="Full Name"
                  value={patientForm.fullName}
                  onChange={(e) => setPatientForm({ ...patientForm, fullName: e.target.value })}
                  required
                />
                <input
                  className="input"
                  placeholder="Phone"
                  value={patientForm.phone}
                  onChange={(e) => setPatientForm({ ...patientForm, phone: e.target.value })}
                  required
                />
                <input
                  className="input"
                  placeholder="Blood Group (e.g. O+)"
                  value={patientForm.bloodGroup}
                  onChange={(e) => setPatientForm({ ...patientForm, bloodGroup: e.target.value })}
                />
                <button className="btn btn-primary" type="submit" disabled={saving}>
                  {saving ? "Saving..." : "Add Patient"}
                </button>
              </form>

              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Blood Group</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map((p) => (
                    <tr key={p._id || p.id}>
                      <td>{p.fullName || p.name}</td>
                      <td>{p.phone || "-"}</td>
                      <td>{p.bloodGroup || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {activeTab === "doctors" && (
            <>
              <h2 className="section-title">Add Doctor</h2>
              <form className="form-grid" onSubmit={handleAddDoctor}>
                <input
                  className="input"
                  placeholder="Full Name"
                  value={doctorForm.fullName}
                  onChange={(e) => setDoctorForm({ ...doctorForm, fullName: e.target.value })}
                  required
                />
                <input
                  className="input"
                  placeholder="Specialization"
                  value={doctorForm.specialization}
                  onChange={(e) => setDoctorForm({ ...doctorForm, specialization: e.target.value })}
                  required
                />
                <input
                  className="input"
                  type="number"
                  placeholder="Consultation Fee"
                  value={doctorForm.consultationFee}
                  onChange={(e) => setDoctorForm({ ...doctorForm, consultationFee: e.target.value })}
                />
                <button className="btn btn-primary" type="submit" disabled={saving}>
                  {saving ? "Saving..." : "Add Doctor"}
                </button>
              </form>

              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Specialization</th>
                    <th>Fee</th>
                  </tr>
                </thead>
                <tbody>
                  {doctors.map((d) => (
                    <tr key={d._id || d.id}>
                      <td>{d.fullName || d.name}</td>
                      <td>{d.specialization || "-"}</td>
                      <td>{d.consultationFee ?? "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {activeTab === "appointments" && (
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Time Slot</th>
                  <th>Reason</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((a) => (
                  <tr key={a._id || a.id}>
                    <td>{a.appointmentDate || "-"}</td>
                    <td>{a.timeSlot || "-"}</td>
                    <td>{a.reason || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>
    </div>
  );
}