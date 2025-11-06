import React, { useMemo, useState } from "react";
import Card from "../components/Card";
import Table from "../components/Table";
import Button from "../components/Button";
import StatusPill from "../components/StatusPill";
import Modal from "../components/Modal";

export default function PassengerHub() {
  const initial = [
    { id: "P001", name: "Arjun Mehta", flight: "6E512", seat: "12A", clazz: "Economy", status: "Scheduled" },
    { id: "P002", name: "Sara Khan",  flight: "AI203", seat: "2C",  clazz: "Business", status: "Boarding" },
    { id: "P003", name: "Dev Patel",  flight: "UK701", seat: "18F", clazz: "Economy", status: "Delayed" },
    { id: "P004", name: "Isha Rao",   flight: "SG114", seat: "7B",  clazz: "Premium",  status: "On Time" },
  ];

  const [rows, setRows] = useState(initial);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [clazz, setClazz] = useState("All");

  // modal state
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    flight: "",
    seat: "",
    clazz: "Economy",
    status: "Scheduled",
  });
  const [err, setErr] = useState("");

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Flight", accessor: "flight" },
    { header: "Seat", accessor: "seat" },
    { header: "Class", accessor: "clazz" },
    { header: "Status", accessor: "status" },
    { header: "Actions", accessor: "__actions" },
  ];

  const filtered = useMemo(() => {
    return rows.filter(r => {
      const okQ = q.trim() === "" || [r.id, r.name, r.flight, r.seat].join(" ").toLowerCase().includes(q.toLowerCase());
      const okS = status === "All" ? true : r.status === status;
      const okC = clazz === "All" ? true : r.clazz === clazz;
      return okQ && okS && okC;
    });
  }, [rows, q, status, clazz]);

  const remove = (id) => setRows(rs => rs.filter(r => r.id !== id));

  // helpers
  const nextId = () => {
    const n = rows.length + 1;
    return "P" + String(n).padStart(3, "0");
    // (Optionally compute this from max numeric part in rows if you allow deletes)
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setErr("");

    const { name, flight, seat, clazz, status } = form;
    if (!name || !flight || !seat) {
      setErr("Name, Flight and Seat are required.");
      return;
    }

    const newRow = {
      id: nextId(),
      name: name.trim(),
      flight: flight.trim().toUpperCase(),
      seat: seat.trim().toUpperCase(),
      clazz,
      status,
    };
    setRows(r => [newRow, ...r]);
    setForm({ name: "", flight: "", seat: "", clazz: "Economy", status: "Scheduled" });
    setOpen(false);
  };

  return (
    <div className="page">
      <h2>Passenger Experience Hub</h2>

      {/* Filters */}
      <Card
        title="Filters"
        right={
          <div style={{ display: "flex", gap: 10 }}>
            <Button variant="ghost" onClick={() => { setQ(""); setStatus("All"); setClazz("All"); }}>
              Reset
            </Button>
            <Button onClick={() => setOpen(true)}>Check In Passenger</Button>
          </div>
        }
      >
        <div className="filters-row">
          <input
            placeholder="Search name, ID, flight..."
            value={q}
            onChange={e => setQ(e.target.value)}
          />
          <select value={status} onChange={e => setStatus(e.target.value)}>
            {["All", "Scheduled", "Boarding", "On Time", "Delayed", "Cancelled"].map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select value={clazz} onChange={e => setClazz(e.target.value)}>
            {["All", "Economy", "Premium", "Business", "First"].map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </Card>

      {/* Passengers Table */}
      <Card title="Passengers">
        <Table
          columns={columns}
          rows={filtered}
          keyField="id"
          renderCell={(col, row) => {
            if (col.accessor === "status") return <StatusPill text={row.status} />;
            if (col.accessor === "__actions") {
              return (
                <div style={{ display: "flex", gap: 8 }}>
                  <Button size="sm" variant="ghost" onClick={() => alert(`Update ${row.id}`)}>Update</Button>
                  <Button size="sm" variant="danger" onClick={() => remove(row.id)}>Remove</Button>
                </div>
              );
            }
            return row[col.accessor];
          }}
        />
      </Card>

      {/* Check-in Modal */}
      <Modal open={open} onClose={() => setOpen(false)} title="Check In Passenger">
        <form onSubmit={onSubmit} className="form-grid">
          <div className="field">
            <label>Name</label>
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
          </div>
          <div className="field">
            <label>Flight</label>
            <input value={form.flight} onChange={e => setForm({ ...form, flight: e.target.value })} placeholder="e.g., AI203" />
          </div>
          <div className="field">
            <label>Seat</label>
            <input value={form.seat} onChange={e => setForm({ ...form, seat: e.target.value })} placeholder="e.g., 12A" />
          </div>
          <div className="field">
            <label>Class</label>
            <select value={form.clazz} onChange={e => setForm({ ...form, clazz: e.target.value })}>
              {["Economy", "Premium", "Business", "First"].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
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
            <Button type="submit">Check In</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
