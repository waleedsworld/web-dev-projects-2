import { Link } from "react-router-dom";
import SideBar from "./SideBar";

const SideBarContainer = ({ onNavigate }) => {
  return (
    <div className="menu">
      <div className="navbar-brand-box my-3">
        <Link to="/" className="logo mx-4 px-4" onClick={onNavigate}>
          WEBDECODED
        </Link>
      </div>
      <div data-simplebar className="h-100">
        <SideBar onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default SideBarContainer;
