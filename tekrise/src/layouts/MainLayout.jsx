import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">

      {/* Navbar will be added in Phase 2 */}

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer will be added in Phase 2 */}

    </div>
  );
};

export default MainLayout;