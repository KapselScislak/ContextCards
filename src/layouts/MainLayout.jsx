import SideBar from "../components/SideBar";
import Footer from "../components/Footer";
import { Outlet } from "react-router";

function MainLayout() {
  return (
    <div className="app-layout">
      <SideBar />

      <main className="main-content">
        <div className="page-container">
          <div className="page-body">
            <Outlet />
          </div>

          <Footer />
        </div>
      </main>
    </div>
  );
}
export default MainLayout;
