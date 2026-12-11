import { Link, Outlet, useLoaderData } from "react-router-dom";

export async function dashboardLoader() {
  return { user: "Deep", role: "admin" };
}

export default function Dashboard() {
  const data = useLoaderData();

  return (
    <div>
      <h2>Dashboard (parent) - {data.user}</h2>
      <Link style={{ color: "#fff"}} to="admin">Admin</Link> | <Link style={{ color: "#fff"}} to="members">Members</Link> |{" "}
      <Link style={{ color: "#fff"}} to="settings">Settings</Link>   {/* NOTUN */}
      <hr />
      <Outlet context={{ user: data.user }} />
    </div>
  );
}