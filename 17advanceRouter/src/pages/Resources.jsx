import { Link, Outlet } from "react-router-dom";

export default function Resources() {
  return (
    <div>
      <h2>Resources (parent)</h2>
      <p>এই section এ learning materials আছে।</p>
      {/* Videos এ new tab এ যাবে */}
      <Link to="videos" target="_blank" rel="noopener noreferrer">
        Videos ↗
      </Link>
      <hr />
      <Outlet />
    </div>
  );
}