import { useNavigate } from "react-router-dom";

export default function Security() {
  const navigate = useNavigate();

  return (
    <div>
      <h5>Security page</h5>
      <p>Ekhane password ar 2FA settings thakbe.</p>

      {/* ".." = ek dhap upore, mane /dashboard/settings/profile */}
      <button onClick={() => navigate("..")}>Profile e fire jao</button>

      {/* absolute path: URL er shuru theke */}
      <button onClick={() => navigate("/dashboard/settings/billing")}>Billing e jao</button>
    </div>
  );
}