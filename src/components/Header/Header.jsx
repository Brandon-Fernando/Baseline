// import "./Header.css";
// import { useNavigate } from "react-router-dom";

// const Header = ({ }) => {
//   const navigate = useNavigate();

//   return(
//     <div className="header-container">
//       <img onClick={() => navigate("/")} src="/Logo/Logo.png" alt="Logo" className="header-logo"/>
      
//       <div className="menu-container">
//         <span>menu</span>

//         <i className="fa-solid fa-bars"/>
//       </div>
//     </div>
//   )
// }

// export default Header;

import { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import BottomSheet from "../DetailsModal/DetailsModal";
import "./Header.css";

export default function Header() {
  const navigate = useNavigate();
  const menuRef = useRef(null);

  return (
    <div className="header-container">
      <img
        onClick={() => navigate("/")}
        src="/Logo/Logo.png"
        alt="Logo"
        className="header-logo"
      />

      <button
        type="button"
        className="menu-container"
        aria-haspopup="dialog"
        onClick={() => menuRef.current.showModal()}
      >
        <span>Menu</span>
        <i className="fa-solid fa-bars" aria-hidden="true" />
      </button>

      <BottomSheet dialogRef={menuRef} title="Menu">
        {({ close }) => (
          <nav aria-label="Main navigation">
            <Link to="/" onClick={close}>Home</Link>
          </nav>
        )}
      </BottomSheet>
    </div>
  );
}