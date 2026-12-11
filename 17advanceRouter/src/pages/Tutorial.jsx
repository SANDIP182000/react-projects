// pages/Tutorial.jsx
import { Link, Outlet } from "react-router-dom";
export default function Tutorial() {
  return (
    <div>
      <h3>Tutorial (parent)</h3>
      <Link style={{ color: "#fff"}} to="docs">Docs</Link>
      <hr />
      <Outlet />
    </div>
  );
}