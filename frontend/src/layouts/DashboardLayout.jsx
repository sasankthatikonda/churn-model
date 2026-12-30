
import { Outlet } from "react-router-dom";
import Header from "../components/common/Header";
import Sidebar from "../components/common/Sidebar";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-slate-100">
      <Header />

      <div className="flex min-h-[calc(100vh-76px)]">
        <Sidebar />

        <main className="min-w-0 flex-1 p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
