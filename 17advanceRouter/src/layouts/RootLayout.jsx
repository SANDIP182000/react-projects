import { Outlet, useNavigation } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function RootLayout() {
  const navigation = useNavigation(); // loader cholche kina jante

  return (
    <>
      <Navbar  />
      {navigation.state === "loading" && <p>Loading...</p>}
      <main style={{ padding: 16 }}>
        <Outlet />   {/* ekhane Home / About / Contact / Dashboard boshbe */}
      </main>
    </>
  );
}