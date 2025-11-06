// server/server.js
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());              // allow http://localhost:3000 to call API
app.use(express.json());      // parse JSON bodies

// ---- In-memory data (resets on server restart) ----
let gates = [
  { id: "A1", status: "Available", flight: "-", capacity: 102 },
  { id: "A2", status: "Available", flight: "-", capacity: 171 },
  { id: "B4", status: "Occupied",  flight: "AA1234", capacity: 109 },
  { id: "C1", status: "Occupied",  flight: "AA7890", capacity: 263 },
];

let flights = [
  { id: "AI203", airline: "Air India", from: "DEL", to: "BLR", gate: "18", time: "12:40", status: "Boarding" },
  { id: "6E512", airline: "IndiGo",   from: "BOM", to: "JAI", gate: "04", time: "13:05", status: "On Time" },
];

let crew = [
  { id: "C001", name: "Capt. Arjun Khanna", role: "Pilot",       airline: "Air India", status: "Active" },
  { id: "C005", name: "Aditi Sharma",       role: "Cabin Crew",  airline: "Air India", status: "Active" },
];

// ---- Gates Endpoints ----
app.get("/api/gates", (req, res) => res.json(gates));

app.patch("/api/gates/:id/assign", (req, res) => {
  const { id } = req.params;
  const { flight } = req.body;
  const g = gates.find(x => x.id.toUpperCase() === id.toUpperCase());
  if (!g) return res.status(404).json({ error: "Gate not found" });
  g.status = "Occupied";
  g.flight = (flight || "-").toUpperCase();
  res.json(g);
});

app.patch("/api/gates/:id/release", (req, res) => {
  const { id } = req.params;
  const g = gates.find(x => x.id.toUpperCase() === id.toUpperCase());
  if (!g) return res.status(404).json({ error: "Gate not found" });
  g.status = "Available";
  g.flight = "-";
  res.json(g);
});

app.patch("/api/gates/releaseByFlight/:flight", (req, res) => {
  const { flight } = req.params;
  let updated = null;
  gates = gates.map(g => {
    if (g.flight && g.flight.toUpperCase() === flight.toUpperCase()) {
      updated = { ...g, status: "Available", flight: "-" };
      return updated;
    }
    return g;
  });
  if (!updated) return res.status(404).json({ error: "No gate held by this flight" });
  res.json(updated);
});

// ---- Flights Endpoints ----
app.get("/api/flights", (req, res) => res.json(flights));

app.post("/api/flights", (req, res) => {
  const f = req.body;
  if (!f.id || !f.airline || !f.from || !f.to) {
    return res.status(400).json({ error: "id, airline, from, to are required" });
  }
  f.id = f.id.toUpperCase();
  f.from = f.from.toUpperCase();
  f.to = f.to.toUpperCase();
  flights = [f, ...flights];

  // optional: auto-assign gate if provided
  if (f.gate) {
    const g = gates.find(x => x.id.toUpperCase() === f.gate.toUpperCase());
    if (g) { g.status = "Occupied"; g.flight = f.id; }
  }
  res.status(201).json(f);
});

app.delete("/api/flights/:id", (req, res) => {
  const { id } = req.params;
  const idx = flights.findIndex(f => f.id.toUpperCase() === id.toUpperCase());
  if (idx === -1) return res.status(404).json({ error: "Flight not found" });

  // release gate if held by this flight
  gates = gates.map(g =>
    g.flight?.toUpperCase?.() === id.toUpperCase()
      ? { ...g, status: "Available", flight: "-" }
      : g
  );

  const removed = flights[idx];
  flights.splice(idx, 1);
  res.json(removed);
});

// ---- Crew Endpoints ----
app.get("/api/crew", (req, res) => res.json(crew));

app.patch("/api/crew/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // "Active" | "Break" | "Off Duty"
  const c = crew.find(x => x.id === id);
  if (!c) return res.status(404).json({ error: "Crew not found" });
  if (status) c.status = status;
  res.json(c);
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
