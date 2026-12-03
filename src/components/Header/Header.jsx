import "./Header.css";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  return(
    <div className="header-container">
      <img onClick={() => navigate("/")} src="/Logo/Logo.png" alt="Logo" className="header-logo"/>
      
      <div className="menu-container">
        <span>menu</span>

        <i className="fa-solid fa-bars"/>
      </div>
    </div>
  )
}

export default Header;