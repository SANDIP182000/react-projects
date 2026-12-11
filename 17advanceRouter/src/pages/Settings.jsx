import { Outlet } from "react-router-dom";
import Tabs from "../components/Tabs";

export default function Settings() {
  return (
    <div>
      <h3>Settings (parent)</h3>

      {/* "." mane current route (/dashboard/settings), end mane exact match */}
      <Tabs
        tabs={[
          { to: ".", label: "Overview", end: true },
          { to: "profile", label: "Profile" },
          { to: "billing", label: "Billing" },
        ]}
      />

      <Outlet />  {/* Overview / Profile / Billing ekhane khulbe */}
    </div>
  );
}