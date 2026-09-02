"use client";

import { useEffect, useState } from "react";
import axios from "axios";

const API = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function Home() {
  const [mode, setMode] = useState("login");
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");
  const [employees, setEmployees] = useState([]);
  const [logs, setLogs] = useState([]);

  const [auth, setAuth] = useState({
    email: "admin@example.com",
    password: "Admin@12345",
    role: "admin",
  });

  const [employee, setEmployee] = useState({
    employee_id: "EMP1001",
    name: "Demo Employee",
    department: "Finance",
    designation: "Accountant",
    manager_id: "",
  });

  const [log, setLog] = useState({
    employee_id: "EMP1001",
    event_type: "login",
    details: '{"ip_address":"192.168.1.10","device":"laptop-01"}',
  });

  useEffect(() => {
    const saved = localStorage.getItem("itbis_token");
    if (saved) {
      setToken(saved);
      loadMe(saved);
    }
  }, []);

  async function loadMe(t) {
    try {
      const r = await axios.get(`${API}/auth/me`, {
        headers: { Authorization: `Bearer ${t}` },
      });
      setUser(r.data);
      loadEmployees(t);
      loadLogs(t);
    } catch {
      localStorage.removeItem("itbis_token");
      setToken("");
    }
  }

  async function submitAuth(e) {
    e.preventDefault();
    setMessage("");
    try {
      if (mode === "signup") {
        await axios.post(`${API}/auth/signup`, auth);
        setMessage("Signup successful. Now log in.");
        setMode("login");
      } else {
        const r = await axios.post(`${API}/auth/login`, {
          email: auth.email,
          password: auth.password,
        });
        localStorage.setItem("itbis_token", r.data.access_token);
        setToken(r.data.access_token);
        setUser(r.data.user);
        await loadEmployees(r.data.access_token);
        await loadLogs(r.data.access_token);
      }
    } catch (err) {
      setMessage(err.response?.data?.detail || "Request failed");
    }
  }

  async function loadEmployees(t = token) {
    try {
      const r = await axios.get(`${API}/employees`, {
        headers: { Authorization: `Bearer ${t}` },
      });
      setEmployees(r.data);
    } catch (err) {
      setMessage(err.response?.data?.detail || "Could not load employees");
    }
  }

  async function loadLogs(t = token) {
    try {
      const r = await axios.get(`${API}/logs?limit=20`, {
        headers: { Authorization: `Bearer ${t}` },
      });
      setLogs(r.data);
    } catch {}
  }

  async function createEmployee(e) {
    e.preventDefault();
    try {
      await axios.post(`${API}/employees`, {
        ...employee,
        manager_id: employee.manager_id ? Number(employee.manager_id) : null,
      }, { headers: { Authorization: `Bearer ${token}` } });
      setMessage("Employee onboarded.");
      loadEmployees();
    } catch (err) {
      setMessage(err.response?.data?.detail || "Could not create employee");
    }
  }

  async function ingestLog(e) {
    e.preventDefault();
    try {
      const details = JSON.parse(log.details);
      await axios.post(`${API}/logs/ingest`, {
        employee_id: log.employee_id,
        event_type: log.event_type,
        details,
      }, { headers: { Authorization: `Bearer ${token}` } });
      setMessage("Activity log ingested into MongoDB.");
      loadLogs();
    } catch (err) {
      setMessage(err.response?.data?.detail || "Invalid log details");
    }
  }

  function logout() {
    localStorage.removeItem("itbis_token");
    setToken("");
    setUser(null);
  }

  if (!user) {
    return (
      <main className="auth">
        <section className="card">
          <h1>ITBIS</h1>
          <p>Insider Threat Behavioral Intelligence System</p>
          <h2>{mode === "login" ? "Login" : "Create account"}</h2>

          <form onSubmit={submitAuth}>
            <label>Email</label>
            <input type="email" value={auth.email}
              onChange={e => setAuth({...auth, email:e.target.value})} required />

            <label>Password</label>
            <input type="password" value={auth.password}
              onChange={e => setAuth({...auth, password:e.target.value})} required />

            {mode === "signup" && (
              <>
                <label>Role</label>
                <select value={auth.role}
                  onChange={e => setAuth({...auth, role:e.target.value})}>
                  <option value="admin">admin</option>
                  <option value="security_analyst">security_analyst</option>
                  <option value="soc_engineer">soc_engineer</option>
                  <option value="security_manager">security_manager</option>
                </select>
              </>
            )}

            <button type="submit">{mode === "login" ? "Login" : "Sign up"}</button>
          </form>

          {message && <div className="message">{message}</div>}

          <button className="link" onClick={() => setMode(mode === "login" ? "signup" : "login")}>
            {mode === "login" ? "Create a new account" : "Back to login"}
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="page">
      <header>
        <div>
          <h1>ITBIS Dashboard</h1>
          <p>{user.email} · <strong>{user.role}</strong></p>
        </div>
        <button onClick={logout}>Logout</button>
      </header>

      {message && <div className="message">{message}</div>}

      <section className="grid">
        <div className="card">
          <h2>Onboard Employee</h2>
          <form onSubmit={createEmployee}>
            {["employee_id","name","department","designation","manager_id"].map(k => (
              <input key={k} placeholder={k.replace("_"," ")}
                value={employee[k]}
                onChange={e => setEmployee({...employee,[k]:e.target.value})}
              />
            ))}
            <button type="submit">Create Employee</button>
          </form>
        </div>

        <div className="card">
          <h2>Ingest Activity Log</h2>
          <form onSubmit={ingestLog}>
            <input value={log.employee_id}
              onChange={e => setLog({...log,employee_id:e.target.value})}
              placeholder="employee_id" />
            <input value={log.event_type}
              onChange={e => setLog({...log,event_type:e.target.value})}
              placeholder="event_type" />
            <textarea value={log.details}
              onChange={e => setLog({...log,details:e.target.value})}
              rows="5" />
            <button type="submit">Ingest Log</button>
          </form>
        </div>
      </section>

      <section className="card">
        <div className="row">
          <h2>Employees</h2>
          <button onClick={() => loadEmployees()}>Refresh</button>
        </div>
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Designation</th></tr></thead>
          <tbody>
            {employees.map(e => (
              <tr key={e.employee_id}>
                <td>{e.employee_id}</td><td>{e.name}</td>
                <td>{e.department}</td><td>{e.designation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card">
        <div className="row">
          <h2>Recent Activity Logs</h2>
          <button onClick={() => loadLogs()}>Refresh</button>
        </div>
        <table>
          <thead><tr><th>Employee</th><th>Event</th><th>Time</th><th>Details</th></tr></thead>
          <tbody>
            {logs.map(l => (
              <tr key={l._id}>
                <td>{l.employee_id}</td><td>{l.event_type}</td>
                <td>{l.timestamp}</td><td><code>{JSON.stringify(l.details)}</code></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
