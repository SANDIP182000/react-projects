// pages/Members.jsx
import { useOutletContext } from "react-router-dom";
export default function Members() {
  const { user } = useOutletContext();
  return <h3>Members page. Logged in: {user}</h3>;
}