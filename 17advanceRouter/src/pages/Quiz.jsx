import { useNavigate } from "react-router-dom";

export default function Quiz() {
  const navigate = useNavigate();

  return (
    <div>
      <h5>Quiz (leaf page)</h5>
      <p>এটা Resources chain এর শেষ page। এর কোনো child নাই।</p>
      <button onClick={() => navigate(-1)}>এক ধাপ পিছনে</button>
      <button onClick={() => navigate("/home")}>Home এ যাও</button>
    </div>
  );
}