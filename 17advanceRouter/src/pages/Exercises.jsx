import { Link, Outlet } from "react-router-dom";

export default function Exercises() {
  return (
    <div>
      <h4>Exercises (parent)</h4>
      <p>এখানে practice problems আছে।</p>
      <Link to="quiz" target="_blank" rel="noopener noreferrer">
        Quiz ↗
      </Link>
      <hr />
      <Outlet />
    </div>
  );
}