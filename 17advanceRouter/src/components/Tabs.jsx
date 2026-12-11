import { NavLink } from "react-router-dom";

const tabStyle = ({ isActive }) => ({
  padding: "6px 14px",
  marginRight: 4,
  border: "1px solid #ccc",
  borderBottom: isActive ? "3px solid tomato" : "1px solid #ccc",
  borderRadius: "6px 6px 0 0",
  background: isActive ? "#fff3f0" : "#f5f5f5",
  color: isActive ? "tomato" : "black",
  textDecoration: "none",
});

// tabs = [{ to: "profile", label: "Profile", end: false }, ...]
export default function Tabs({ tabs }) {
  return (
    <div style={{ display: "flex", borderBottom: "1px solid #ccc", marginBottom: 12 }}>
      {tabs.map((tab) => (
        <NavLink key={tab.to} to={tab.to} end={tab.end} style={tabStyle}>
          {tab.label}
        </NavLink>
      ))}
    </div>
  );
}