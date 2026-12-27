import { NavLink } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  marginRight: 14,
  fontWeight: isActive ? "bold" : "normal",
  color: isActive ? "tomato" : "yellow",
});

export default function Navbar() {
  return (
    <nav style={{ padding: 12, borderBottom: "1px solid #ccc" }}>
      <NavLink to="/home" style={linkStyle}>Home</NavLink>
      <NavLink to="/about" style={linkStyle}>About</NavLink>
      <NavLink to="/contact" style={linkStyle}>Contact</NavLink>
      <NavLink to="/dashboard" style={linkStyle}>Dashboard</NavLink>

    </nav>
  );
}