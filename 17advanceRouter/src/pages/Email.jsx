// pages/Email.jsx  (form submit er por redirect + state pathano)
import { useNavigate } from "react-router-dom";
export default function Email() {
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/home", { replace: true, state: { msg: "Email pathano hoyeche!" } });
  };
  return (
    <form onSubmit={handleSubmit}>
      <h3>Email page</h3>
      <input placeholder="Tomar email" />
      <button type="submit">Send</button>
    </form>
  );
}