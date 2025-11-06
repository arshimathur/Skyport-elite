import React, { useState } from "react";
import Card from "../../app/components/Card";
import StatusPill from "../../app/components/StatusPill";
import Button from "../../app/components/Button";

const initialGates = Array.from({ length: 18 }, (_, i) => {
  const id = (i + 1).toString().padStart(2, "0");
  const occupied = i % 3 === 0;
  return {
    id,
    status: occupied ? "Occupied" : "Available",
    flight: occupied ? `AI${200 + i}` : "-",
    capacity: 180,
  };
});

export default function GateControl() {
  const [gates, setGates] = useState(initialGates);

  const toggle = (id) => {
    setGates(gs =>
      gs.map(g => g.id === id
        ? {
            ...g,
            status: g.status === "Available" ? "Occupied" : "Available",
            flight: g.status === "Available" ? `AI${300 + Number(id)}` : "-"
          }
        : g
      )
    );
  };

  return (
    <div className="page">
      <div className="page__grid">
        {/* Summary */}
        <div style={{ gridColumn: "span 12", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          <Card title="Total Gates"><div style={{ fontSize: 26, fontWeight: 700 }}>{gates.length}</div></Card>
          <Card title="Occupied"><div style={{ fontSize: 26, fontWeight: 700 }}>{gates.filter(g => g.status === "Occupied").length}</div></Card>
          <Card title="Available"><div style={{ fontSize: 26, fontWeight: 700 }}>{gates.filter(g => g.status === "Available").length}</div></Card>
        </div>

        {/* Grid */}
        <div style={{ gridColumn: "span 12" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 12
          }}>
            {gates.map(g => (
              <Card key={g.id} title={`Gate ${g.id}`} right={<StatusPill text={g.status} />}>
                <div style={{ display: "grid", gap: 8 }}>
                  <div><strong>Flight:</strong> {g.flight}</div>
                  <div><strong>Capacity:</strong> {g.capacity}</div>
                  <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                    <Button size="sm" onClick={() => toggle(g.id)}>
                      {g.status === "Available" ? "Assign Flight" : "Release Gate"}
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => alert(`Edit Gate ${g.id}`)}>Edit</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
