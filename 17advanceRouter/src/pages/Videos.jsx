import { Link, Outlet } from "react-router-dom";

export default function Videos() {
  return (
    <div>
      <h3>Videos (parent)</h3>
      <p>এখানে video lessons আছে।</p>
      <Link to="exercises" target="_blank" rel="noopener noreferrer">
        Exercises ↗
      </Link>
      <hr />
      <Outlet />
    </div>
  );
}