import React from "react";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import CategoryIcon from "@mui/icons-material/Category";
import GroupIcon from "@mui/icons-material/Group";
import NotificationsIcon from "@mui/icons-material/Notifications";
import {
  LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, BarChart, Bar, Legend
} from "recharts";
import "./Insights.css";

export default function DashboardHome() {
  const cards = [
    { title: "PRODUCTS", value: 249, icon: <ShoppingCartIcon />, color: "#1E88E5" },
    { title: "CATEGORIES", value: 25, icon: <CategoryIcon />, color: "#FB8C00" },
    { title: "CUSTOMERS", value: 1500, icon: <GroupIcon />, color: "#43A047" },
    { title: "ALERTS", value: 56, icon: <NotificationsIcon />, color: "#E53935" },
  ];

  const data = [
    { name: "Page A", uv: 4000, pv: 2400 },
    { name: "Page B", uv: 3000, pv: 1398 },
    { name: "Page C", uv: 9800, pv: 8000 },
    { name: "Page D", uv: 3908, pv: 4800 },
    { name: "Page E", uv: 4800, pv: 3800 },
    { name: "Page F", uv: 3800, pv: 4300 },
    { name: "Page G", uv: 4300, pv: 2100 },
  ];

  return (
    
    <div className="dashboard">
      <h1>DASHBOARD</h1>
      <div className="cards-container">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="card"
            style={{ backgroundColor: card.color }}
          >
            <div className="card-icon">{card.icon}</div>
            <div className="card-details">
              <h4>{card.title}</h4>
              <p>{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="charts-container">
        <LineChart width={500} height={300} data={data}>
          <Line type="monotone" dataKey="pv" stroke="#8884d8" />
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
        </LineChart>

        <BarChart width={500} height={300} data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="pv" fill="#8884d8" />
          <Bar dataKey="uv" fill="#82ca9d" />
        </BarChart>
      </div>
    </div>
    
  );
}
