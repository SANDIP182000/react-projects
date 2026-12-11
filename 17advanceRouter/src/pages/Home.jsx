import { Link, Outlet, useLocation } from "react-router-dom";

export default function Home() {
  const location = useLocation();
  const msg = location.state?.msg;

  return (
    <div>
      <h2>Home (parent page)</h2>
      {msg && <p style={{ color: "green" }}>{msg}</p>}

      <Link style={{ color: "#fff"}} to="product">Product</Link> |{" "}
      <Link style={{ color: "#fff"}} to="product/42">Product 42</Link> |{" "}
      <Link style={{ color: "#fff"}} to="tutorial">Tutorial</Link> |{" "}
      {/* new tab এ খুলবে */}
      <Link style={{ color: "#fff"}} to="resources" target="_blank" rel="noopener noreferrer">
        Resources ↗
      </Link>

      <hr />
      <Outlet />
    </div>
  );
}