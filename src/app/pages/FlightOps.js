import React, { useMemo, useState } from "react";
import Card from "../components/Card";
import Table from "../components/Table";
import Button from "../components/Button";
import StatusPill from "../components/StatusPill";
import Modal from "../components/Modal";
import AirlineBadge from "../components/AirlineBadge";
import { useGates } from "../store/GateStore";

const API = process.env.REACT_APP_API_URL;

export default function FlightOps() {
  const { assignGate, releaseByFlight, gateForFlight } = useGates();

  // Mock initial dataset
  const initial = [
    { id: "AI203", airline: "Air India", from: "DEL", to: "BLR", gate: "18", time: "12:40", status: "Boarding" },
    { id: "6E512", airline: "IndiGo", from: "BOM", to: "JAI", gate: "04", time: "13:05", status: "On Time" },
    { id: "UK701", airline: "Vistara", from: "HYD", to: "IXC", gate: "27", time: "13:30", status: "Delayed" },
    { id: "SG114", airline: "SpiceJet", from: "GOI", to: "PNQ", gate: "09", time: "14:10", status: "Scheduled" },
  ];

  const [rows, setRows] = useState(initial);

  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [airline, setAirline] = useState("All");

  // Modal state
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    id: "",
    airline: "",
    from: "",
    to: "",
    gate: "",
    time: "",
    status: "Scheduled"
  });
  const [err, setErr] = useState("");

  const columns = [
    { header: "Flight", accessor: "id" },
    { header: "Airline", accessor: "airline" },
    { header: "From", accessor: "from" },
    { header: "To", accessor: "to" },
    { header: "Gate", accessor: "gate" },
    { header: "Time", accessor: "time" },
    { header: "Status", accessor: "status" },
    { header: "Actions", accessor: "__actions" },
  ];

  const filtered = useMemo(() => {
    return rows.filter(r => {
      const okQ = q === "" || [r.id, r.airline, r.from, r.to].join(" ").toLowerCase().includes(q.toLowerCase());
      const okS = status === "All" ? true : r.status === status;
      const okA = airline === "All" ? true : r.airline === airline;
      return okQ && okS && okA;
    });
  }, [rows, q, status, airline]);

  const remove = (id) => {
    // release any gate this flight occupies (global)
    const g = gateForFlight(id);
    if (g) releaseByFlight(id);
    // remove from local table
    setRows(rs => rs.filter(r => r.id !== id));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setErr("");

    const { id, airline, from, to, gate, time, status } = form;
    if (!id || !airline || !from || !to) {
      setErr("Flight, Airline, From, and To are required.");
      return;
    }

    const newRow = {
      id: id.toUpperCase(),
      airline,
      from: from.toUpperCase(),
      to: to.toUpperCase(),
      gate: gate.trim(),
      time,
      status
    };

    setRows(r => [newRow, ...r]);

    // Assign gate in global store if provided
    if (newRow.gate) {
      assignGate(newRow.gate.toUpperCase(), newRow.id);
    }

    setOpen(false);
    setForm({ id: "", airline: "", from: "", to: "", gate: "", time: "", status: "Scheduled" });
  };

  return (
    <div className="page">
      <h2>Flight Operations Center</h2>

      {/* Filters */}
      <Card
        title="Filters"
        right={
          <div style={{ display: "flex", gap: 10 }}>
            <Button variant="ghost" onClick={() => { setQ(""); setStatus("All"); setAirline("All"); }}>
              Reset
            </Button>
            <Button onClick={() => setOpen(true)}>+ Add Flight</Button>
          </div>
        }
      >
        <div className="filters-row">
          <input
            placeholder="Search flight, airline, route..."
            value={q}
            onChange={e => setQ(e.target.value)}
          />
          <select value={status} onChange={e => setStatus(e.target.value)}>
            {["All", "Scheduled", "Boarding", "On Time", "Delayed", "Cancelled"].map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select value={airline} onChange={e => setAirline(e.target.value)}>
            {["All", "Air India", "IndiGo", "Vistara", "SpiceJet"].map(a => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>
      </Card>

      {/* Flights Table */}
      <Card title="Flights">
        <Table
          columns={columns}
          rows={filtered}
          keyField="id"
          renderCell={(col, row) => {
            if (col.accessor === "airline") {
              return <AirlineBadge name={row.airline} />;
            }
            if (col.accessor === "status") {
              return <StatusPill text={row.status} />;
            }
            if (col.accessor === "__actions") {
              return (
                <div style={{ display: "flex", gap: 8 }}>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      const gate = prompt(`Assign/Change Gate for ${row.id}:`, row.gate || "");
                      if (gate && gate.trim()) {
                        const g = gate.trim().toUpperCase();
                        assignGate(g, row.id);
                        setRows(r => r.map(it => it.id === row.id ? { ...it, gate: g } : it));
                      }
                    }}
                  >
                    Assign Gate
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => remove(row.id)}>Delete</Button>
                </div>
              );
            }
            return row[col.accessor];
          }}
        />
      </Card>

      {/* Add Flight Modal */}
      <Modal open={open} onClose={() => setOpen(false)} title="Add New Flight">
        <form onSubmit={onSubmit} className="form-grid">
          <div className="field">
            <label>Flight No.</label>
            <input value={form.id} onChange={e => setForm({ ...form, id: e.target.value.toUpperCase() })} />
          </div>
          <div className="field">
            <label>Airline</label>
            <input value={form.airline} onChange={e => setForm({ ...form, airline: e.target.value })} />
          </div>
          <div className="field">
            <label>From</label>
            <input value={form.from} onChange={e => setForm({ ...form, from: e.target.value.toUpperCase() })} />
          </div>
          <div className="field">
            <label>To</label>
            <input value={form.to} onChange={e => setForm({ ...form, to: e.target.value.toUpperCase() })} />
          </div>
          <div className="field">
            <label>Gate</label>
            <input value={form.gate} onChange={e => setForm({ ...form, gate: e.target.value })} placeholder="e.g., B4" />
          </div>
          <div className="field">
            <label>Time</label>
            <input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} />
          </div>
          <div className="field">
            <label>Status</label>
            <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
              {["Scheduled", "Boarding", "On Time", "Delayed", "Cancelled"].map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {err && <div className="form-error">{err}</div>}

          <div className="modal-actions">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit">Add Flight</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
