import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    note: "",
    status: "New",
    follow_up_date: "",
  });

  async function fetchLeads() {
    const res = await fetch("http://localhost:5001/leads");
    const data = await res.json();
    setLeads(data);
  }

  useEffect(() => {
    fetchLeads();
  }, []);

  function updateForm(field, value) {
    setForm({ ...form, [field]: value });
  }

  async function addLead(e) {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("Name is required");
      return;
    }

    await fetch("http://localhost:5001/leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    setForm({
      name: "",
      email: "",
      note: "",
      status: "New",
      follow_up_date: "",
    });

    fetchLeads();
  }

  async function deleteLead(id) {
    await fetch(`http://localhost:5001/leads/${id}`, {
      method: "DELETE",
    });

    fetchLeads();
  }

  async function updateStatus(id, status) {
    await fetch(`http://localhost:5001/leads/${id}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });

    fetchLeads();
  }

  const totalLeads = leads.length;
  const newLeads = leads.filter((lead) => lead.status === "New").length;
  const followUpLeads = leads.filter((lead) => lead.status === "Follow Up").length;
  const soldLeads = leads.filter((lead) => lead.status === "Sold").length;

  const filteredLeads = leads.filter((lead) => {
    const name = lead.name || "";
    const email = lead.email || "";
    const note = lead.note || "";

    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      email.toLowerCase().includes(search.toLowerCase()) ||
      note.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="app">
      <h1>Follow-Up CRM</h1>
      <p>Track leads, notes, and follow-up status.</p>

      <div className="stats">
        <div className="stat-card">
          <h3>Total</h3>
          <p>{totalLeads}</p>
        </div>

        <div className="stat-card">
          <h3>New</h3>
          <p>{newLeads}</p>
        </div>

        <div className="stat-card">
          <h3>Follow Up</h3>
          <p>{followUpLeads}</p>
        </div>

        <div className="stat-card">
          <h3>Sold</h3>
          <p>{soldLeads}</p>
        </div>
      </div>

      <form onSubmit={addLead} className="card form">
        <input
          type="text"
          placeholder="Lead name"
          value={form.name}
          onChange={(e) => updateForm("name", e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => updateForm("email", e.target.value)}
        />

        <textarea
          placeholder="Note"
          value={form.note}
          onChange={(e) => updateForm("note", e.target.value)}
        />

        <input
          type="date"
          value={form.follow_up_date}
          onChange={(e) => updateForm("follow_up_date", e.target.value)}
        />

        <select
          value={form.status}
          onChange={(e) => updateForm("status", e.target.value)}
        >
          <option>New</option>
          <option>Contacted</option>
          <option>Follow Up</option>
          <option>Sold</option>
        </select>

        <button type="submit">Add Lead</button>
      </form>

      <input
        type="text"
        placeholder="Search leads..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      <div className="leads">
        {filteredLeads.map((lead) => (
          <div className="card lead" key={lead.id}>
            <div>
              <h2>{lead.name}</h2>
              <p>{lead.email}</p>
              <p>{lead.note}</p>
              <p>Follow-up: {lead.follow_up_date || "No date set"}</p>

              <select
                value={lead.status}
                onChange={(e) => updateStatus(lead.id, e.target.value)}
              >
                <option>New</option>
                <option>Contacted</option>
                <option>Follow Up</option>
                <option>Sold</option>
              </select>
            </div>

            <button className="delete" onClick={() => deleteLead(lead.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;