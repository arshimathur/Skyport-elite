import React, { useState, useMemo } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import StatusPill from "../components/StatusPill";
import AirlineBadge from "../components/AirlineBadge";


export default function CrewManagement() {

  const initialCrew = [
    { id: "C001", name: "Capt. Arjun Khanna", role: "Pilot", airline: "Air India", status: "Active" },
    { id: "C002", name: "Capt. Rhea Soni", role: "Pilot", airline: "IndiGo", status: "Active" },
    { id: "C003", name: "Capt. Vihaan Rao", role: "Pilot", airline: "Vistara", status: "Break" },
    { id: "C004", name: "Capt. Ishan Malhotra", role: "Pilot", airline: "SpiceJet", status: "Off Duty" },

    { id: "C005", name: "Aditi Sharma", role: "Cabin Crew", airline: "Air India", status: "Active" },
    { id: "C006", name: "Neha Verma", role: "Cabin Crew", airline: "IndiGo", status: "Break" },
    { id: "C007", name: "Ritika Singh", role: "Cabin Crew", airline: "Vistara", status: "Active" },
    { id: "C008", name: "Pooja Kaur", role: "Cabin Crew", airline: "SpiceJet", status: "Off Duty" },

    { id: "C009", name: "Kunal Kapoor", role: "Ground Staff", airline: "Air India", status: "Active" },
    { id: "C010", name: "Aman Patel", role: "Ground Staff", airline: "IndiGo", status: "Break" },
    { id: "C011", name: "Sahil Khan", role: "Ground Staff", airline: "Vistara", status: "Active" },
    { id: "C012", name: "Rahul Roy", role: "Ground Staff", airline: "SpiceJet", status: "Off Duty" },

    { id: "C013", name: "Capt. Nisha Bhat", role: "Pilot", airline: "Vistara", status: "Active" },
    { id: "C014", name: "Shreya Mohan", role: "Cabin Crew", airline: "Air India", status: "Active" },
    { id: "C015", name: "Rohan Iyer", role: "Ground Staff", airline: "IndiGo", status: "Break" },
    { id: "C016", name: "Capt. Aditya Saluja", role: "Pilot", airline: "Air India", status: "Break" },
    { id: "C017", name: "Simran Kaur", role: "Cabin Crew", airline: "Vistara", status: "Active" },
    { id: "C018", name: "Varun Arora", role: "Ground Staff", airline: "SpiceJet", status: "Active" },
  ];

  const [crew, setCrew] = useState(initialCrew);
  const [roleFilter, setRoleFilter] = useState("All");
  const [airlineFilter, setAirlineFilter] = useState("All");

  const filtered = useMemo(() => {
    return crew.filter(c => {
      const okRole = roleFilter === "All" ? true : c.role === roleFilter;
      const okAir = airlineFilter === "All" ? true : c.airline === airlineFilter;
      return okRole && okAir;
    });
  }, [crew, roleFilter, airlineFilter]);

  const nextStatus = (current) => {
    if (current === "Active") return "Break";
    if (current === "Break") return "Off Duty";
    return "Active";
  };

  const toggleStatus = (id) => {
    setCrew(cs =>
      cs.map(c => c.id === id ? { ...c, status: nextStatus(c.status) } : c)
    );
  };

  return (
    <div className="page">
      <h2>Crew Management</h2>

      <Card title="Filters">
        <div className="filters-row">
          <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
            {["All", "Pilot", "Cabin Crew", "Ground Staff"].map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          <select value={airlineFilter} onChange={e => setAirlineFilter(e.target.value)}>
            {["All", "Air India", "IndiGo", "Vistara", "SpiceJet"].map(a => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>
      </Card>

      <div className="crew-grid">
        {filtered.map(member => (
          <Card key={member.id}>
            <div className="crew-card">
              <div className="crew-top">
                <h3>{member.name}</h3>
                <StatusPill text={member.status} />
              </div>
              <p><b>Role:</b> {member.role}</p>
              <div style={{ margin: "6px 0" }}>
  <AirlineBadge name={member.airline} />
</div>


              <Button size="sm" onClick={() => toggleStatus(member.id)}>
                Set {nextStatus(member.status)}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
