// pages/Docs.jsx
import { Link, Outlet } from "react-router-dom";
export default function Docs() {
  return (
    <div>
      <h4>Docs (parent)</h4>
      <Link style={{ color: "#fff"}} to="api">API</Link>
      <hr />
      <Outlet />
    </div>
  );
}