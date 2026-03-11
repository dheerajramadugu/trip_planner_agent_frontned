import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="relative w-full min-h-screen">

      <Navbar />

      {/* Routed pages render here */}
      <main>
        <Outlet />
      </main>

    </div>
  );
}

export default Layout;