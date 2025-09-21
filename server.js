const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

let marks = [];
let seating = [];
let duties = [];

// -------------------- STUDENT MARK PROCESSING -------------------- //
app.get("/marks", (req, res) => res.json(marks));
app.post("/marks", (req, res) => {
  const { id, name, subject, mark } = req.body;
  marks.push({ id, name, subject, mark });
  res.json({ message: "Mark added", data: marks });
});
app.put("/marks/:id", (req, res) => {
  const { id } = req.params;
  const index = marks.findIndex(m => m.id === id);
  if (index !== -1) {
    marks[index] = { id, ...req.body };
    res.json({ message: "Mark updated", data: marks[index] });
  } else res.status(404).json({ message: "Student not found" });
});
app.patch("/marks/:id", (req, res) => {
  const { id } = req.params;
  const mark = marks.find(m => m.id === id);
  if (mark) {
    Object.assign(mark, req.body);
    res.json({ message: "Mark partially updated", data: mark });
  } else res.status(404).json({ message: "Student not found" });
});
app.delete("/marks/:id", (req, res) => {
  marks = marks.filter(m => m.id !== req.params.id);
  res.json({ message: "Mark deleted", data: marks });
});

// -------------------- SEATING ARRANGEMENT -------------------- //
app.get("/seating", (req, res) => res.json(seating));
app.post("/seating", (req, res) => {
  seating.push(req.body);
  res.json({ message: "Seat added", data: seating });
});
app.put("/seating/:id", (req, res) => {
  const index = seating.findIndex(s => s.id === req.params.id);
  if (index !== -1) {
    seating[index] = { ...req.body };
    res.json({ message: "Seat updated", data: seating[index] });
  } else res.status(404).json({ message: "Seat not found" });
});
app.delete("/seating/:id", (req, res) => {
  seating = seating.filter(s => s.id !== req.params.id);
  res.json({ message: "Seat deleted", data: seating });
});

// -------------------- INVIGILATION DUTY -------------------- //
app.get("/duties", (req, res) => res.json(duties));
app.post("/duties", (req, res) => {
  duties.push(req.body);
  res.json({ message: "Duty added", data: duties });
});
app.patch("/duties/:id", (req, res) => {
  const duty = duties.find(d => d.id === req.params.id);
  if (duty) {
    Object.assign(duty, req.body);
    res.json({ message: "Duty updated", data: duty });
  } else res.status(404).json({ message: "Duty not found" });
});
app.delete("/duties/:id", (req, res) => {
  duties = duties.filter(d => d.id !== req.params.id);
  res.json({ message: "Duty deleted", data: duties });
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
