import SideBar from "../components/SideBar";
import { Outlet } from "react-router";

function MainLayout() {
  return (
    <div className="app-layout">
      <SideBar />

      <main className="main-content">
        <div className="page-container">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
export default MainLayout;