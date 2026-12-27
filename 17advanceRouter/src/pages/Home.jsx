import { NavLink, Outlet, useLocation } from "react-router-dom";

export default function Home() {
  const location = useLocation();
  const msg = location.state?.msg;

  console.log(location);
  console.log(msg);
  

  const linkStyle = ({ isActive }) => ({
    marginRight: 14,
    fontWeight: isActive ? "bold" : "normal",
    color: isActive ? "tomato" : "yellow",
  });

  return (
    <div>
      <h2>Home (parent page)</h2>
      {msg && <p style={{ color: "green" }}>{msg}</p>}

      <NavLink style={linkStyle} to="product">Product</NavLink> |{" "}
      <NavLink style={linkStyle} to="product/42">Product 42</NavLink> |{" "}
      <NavLink style={linkStyle} to="tutorial">Tutorial</NavLink> {" "}
      <hr />
      <Outlet />
    </div>
  );
}