const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Follow-Up CRM Backend Running");
});

app.get("/leads", (req, res) => {
  const leads = db.prepare("SELECT * FROM leads ORDER BY id DESC").all();
  res.json(leads);
});

app.post("/leads", (req, res) => {
  const { name, email, note, status, follow_up_date } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }

  const result = db.prepare(`
  INSERT INTO leads (name, email, note, status, follow_up_date)
  VALUES (?, ?, ?, ?, ?)
`).run(name, email, note, status || "New", follow_up_date);

  res.json({
    message: "Lead added",
    id: result.lastInsertRowid,
  });
});

app.patch("/leads/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  db.prepare("UPDATE leads SET status = ? WHERE id = ?").run(status, id);

  res.json({ message: "Lead status updated" });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});