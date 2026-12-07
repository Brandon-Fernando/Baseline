import { Outlet } from "react-router-dom";
import Header from "../Header/Header";
import "./Layout.css";
// import DetailsModal from "../DetailsModal/DetailsModal";

const Layout = () => (
  <div className="layout">
    <div className="sticky-header">
      <Header />
      <div className="header-fade" aria-hidden="true" />
    </div>

    <div className="page-area">
      <main className="page-scroll">
        <div className="page-content">
          {/* <DetailsModal /> */}
          <Outlet />
        </div>
      </main>
    </div>
  </div>
);

export default Layout;