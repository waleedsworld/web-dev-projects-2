import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { NavLink } from "react-router-dom";

// Real routes the app actually serves today.
const routes = [
  { to: "/", icon: "fa-solid fa-gauge-high", label: "Dashboard", end: true },
  { to: "/transactions", icon: "fa-solid fa-money-bill-transfer", label: "Transactions" },
];

// Placeholder destinations — on the roadmap, not wired up yet.
const comingSoon = [
  { icon: "fa-solid fa-users", label: "Users" },
  { icon: "fa-solid fa-calendar-days", label: "Calendar" },
  { icon: "fa-solid fa-cart-arrow-down", label: "E-commerce" },
  { icon: "fa-solid fa-envelope", label: "E-mail" },
];

const SideBar = ({ onNavigate }) => {
  return (
    <div className="h-100">
      <div id="sidebar-menu">
        <ul className="list-unstyled" id="side-menu">
          <li className="menu-title mx-4 px-4">Menu</li>
          {routes.map((r) => (
            <li key={r.to}>
              <NavLink
                to={r.to}
                end={r.end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `menu-item py-3 text-sm my-0 mx-4 px-4 d-flex align-items-center${isActive ? " active" : ""}`
                }
              >
                <div className="menu-pill">
                  <FontAwesomeIcon icon={r.icon} />
                </div>
                <span>{r.label}</span>
              </NavLink>
            </li>
          ))}
          <li className="menu-title mx-4 px-4 mt-3">Coming soon</li>
          {comingSoon.map((r) => (
            <li key={r.label}>
              <span
                className="menu-item is-disabled py-3 text-sm my-0 mx-4 px-4 d-flex align-items-center"
                aria-disabled="true"
                title="Coming soon"
              >
                <div className="menu-pill">
                  <FontAwesomeIcon icon={r.icon} />
                </div>
                <span>{r.label}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default SideBar;
