import React from "react";
import Card from "../components/Card";

import LineChart from "../components/charts/LineChart";
import BarChart from "../components/charts/BarChart";
import DonutChart from "../components/charts/DonutChart";
import RadarChart from "../components/charts/RadarChart";

export default function Analytics() {
  const lineData = [
    { x: "Jan", y: 480 },
    { x: "Feb", y: 520 },
    { x: "Mar", y: 470 },
    { x: "Apr", y: 600 },
    { x: "May", y: 580 },
    { x: "Jun", y: 650 },
  ];

  const barData = [
    { x: "Q1", y: 14 },
    { x: "Q2", y: 16 },
    { x: "Q3", y: 21 },
    { x: "Q4", y: 17 },
  ];

  const donutSegments = [
    { label: "Terminal A", value: 35, color: "#5dd0ff" },
    { label: "Terminal B", value: 42, color: "#a37bff" },
    { label: "Terminal C", value: 23, color: "#62d29a" },
  ];

  const radarAxes = ["ATC", "Ground Crew", "Maintenance", "Customer Service", "Security"];
  const radarValues = [84, 96, 60, 80, 92];

  return (
    <div className="page">
      <div className="page__grid">
        <div style={{ gridColumn: "span 6" }}>
          <Card title="Flight Performance Trends">
            <LineChart data={lineData} />
          </Card>
        </div>
        <div style={{ gridColumn: "span 6" }}>
          <Card title="Revenue (Monthly)">
            <BarChart data={barData} />
          </Card>
        </div>

        <div style={{ gridColumn: "span 4" }}>
          <Card title="Gate Utilization">
            <DonutChart segments={donutSegments} />
          </Card>
        </div>
        <div style={{ gridColumn: "span 8" }}>
          <Card title="Staff Efficiency">
            <RadarChart axes={radarAxes} values={radarValues} />
          </Card>
        </div>
      </div>
    </div>
  );
}
