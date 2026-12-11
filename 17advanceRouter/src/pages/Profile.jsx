import { Outlet } from "react-router-dom";
import Tabs from "../components/Tabs";

export default function Profile() {
  return (
    <div>
      <h4>Profile (parent)</h4>

      <Tabs
        tabs={[
          { to: ".", label: "Overview", end: true },
          { to: "security", label: "Security" },
          { to: "notifications", label: "Notifications" },
        ]}
      />

      <Outlet />  {/* Overview / Security / Notifications ekhane khulbe */}
    </div>
  );
}