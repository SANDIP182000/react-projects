// pages/Api.jsx  (useNavigate demo)
import { useNavigate } from "react-router-dom";
export default function Api() {
  const navigate = useNavigate();
  return (
    <div>
      <h5>API page</h5>
      <button onClick={() => navigate(-1)}>Ek dhap pichone</button>
      <button onClick={() => navigate("/dashboard")}>Dashboard e jao</button>
    </div>
  );
}