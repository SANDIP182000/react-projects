// pages/Contact.jsx
import { Link, Outlet } from "react-router-dom";
export default function Contact() {
  return (
    <div>
      <h2>Contact (parent)</h2>
      <Link style={{ color: "#fff"}} to="phone">Phone</Link> | <Link style={{ color: "#fff"}} to="email">Email</Link>
      <hr />
      <Outlet />
    </div>
  );
}