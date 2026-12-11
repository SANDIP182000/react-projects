import { Link, useRouteError, isRouteErrorResponse } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();
  return (
    <div style={{ padding: 16 }}>
      <h2>{isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : "Kichu ekta vul hoyeche"}</h2>
      <Link to="/home">Home e fire jao</Link>
    </div>
  );
}