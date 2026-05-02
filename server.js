const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let nextId = 20;

let teachers = [
  { id: 1, name: "Teacher", username: "teacher", password: "teacher123", email: "teacher@eduportal.com", subject: "Mathematics", status: "active" },
];

let students = [
  { id: 2, name: "Student", username: "student", password: "student123", email: "student@eduportal.com", status: "active" },
];

const allUsernames = () => [...teachers, ...students];

// ── TEACHERS ──────────────────────────────────────────────
app.get("/api/teachers", (_req, res) => res.json(teachers));

app.post("/api/teachers", (req, res) => {
  const { name, username, password, subject, email } = req.body;
  if (!name || !username || !password || !subject)
    return res.status(400).json({ error: "name, username, password and subject are required" });
  if (allUsernames().find(u => u.username === username))
    return res.status(409).json({ error: "Username already exists" });
  const t = { id: nextId++, name, username, password, subject, email: email || "", status: "active" };
  teachers.push(t);
  res.status(201).json(t);
});

app.put("/api/teachers/:id", (req, res) => {
  const t = teachers.find(t => t.id === +req.params.id);
  if (!t) return res.status(404).json({ error: "Teacher not found" });
  const { name, username, password, subject, email } = req.body;
  if (!name || !username || !subject)
    return res.status(400).json({ error: "name, username and subject are required" });
  if (allUsernames().find(u => u.username === username && u.id !== t.id))
    return res.status(409).json({ error: "Username already exists" });
  Object.assign(t, { name, username, subject, email: email ?? t.email });
  if (password) t.password = password;
  res.json(t);
});

app.patch("/api/teachers/:id/status", (req, res) => {
  const t = teachers.find(t => t.id === +req.params.id);
  if (!t) return res.status(404).json({ error: "Teacher not found" });
  t.status = t.status === "active" ? "inactive" : "active";
  res.json(t);
});

app.delete("/api/teachers/:id", (req, res) => {
  const idx = teachers.findIndex(t => t.id === +req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Teacher not found" });
  teachers.splice(idx, 1);
  res.json({ success: true });
});

// ── STUDENTS ──────────────────────────────────────────────
app.get("/api/students", (_req, res) => res.json(students));

app.post("/api/students", (req, res) => {
  const { name, username, password, email } = req.body;
  if (!name || !username || !password)
    return res.status(400).json({ error: "name, username and password are required" });
  if (allUsernames().find(u => u.username === username))
    return res.status(409).json({ error: "Username already exists" });
  const s = { id: nextId++, name, username, password, email: email || "", status: "active" };
  students.push(s);
  res.status(201).json(s);
});

app.put("/api/students/:id", (req, res) => {
  const s = students.find(s => s.id === +req.params.id);
  if (!s) return res.status(404).json({ error: "Student not found" });
  const { name, username, password, email } = req.body;
  if (!name || !username)
    return res.status(400).json({ error: "name and username are required" });
  if (allUsernames().find(u => u.username === username && u.id !== s.id))
    return res.status(409).json({ error: "Username already exists" });
  Object.assign(s, { name, username, email: email ?? s.email });
  if (password) s.password = password;
  res.json(s);
});

app.patch("/api/students/:id/status", (req, res) => {
  const s = students.find(s => s.id === +req.params.id);
  if (!s) return res.status(404).json({ error: "Student not found" });
  s.status = s.status === "active" ? "inactive" : "active";
  res.json(s);
});

app.delete("/api/students/:id", (req, res) => {
  const idx = students.findIndex(s => s.id === +req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Student not found" });
  students.splice(idx, 1);
  res.json({ success: true });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Backend running → http://localhost:${PORT}`));
