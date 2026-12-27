// pages/About.jsx
import { Link, Outlet } from "react-router-dom";
export default function About() {
  return (
    <div>
      <h2>About (parent)</h2>
      <Link style={{ color: "#fff"}} to="review">Review</Link> | 
      <Link style={{ color: "#fff"}} to="rating">Rating</Link>
      <hr />
      <Outlet />
    </div>
  );
}