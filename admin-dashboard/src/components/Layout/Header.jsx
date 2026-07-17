import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Header = ({ onToggleNav, onToggleTheme, theme }) => {
  const isDark = theme === "dark";
  return (
    <header id="page-topbar">
      <div className="navbar-header">
        <div className="d-flex w-100 justify-content-between align-items-center">
          <div>
            <button
              type="button"
              onClick={onToggleNav}
              className="btn btn-sm px-3 font-size-16 header-item"
              id="vertical-menu-btn"
              aria-label="Toggle navigation menu"
            >
              <FontAwesomeIcon icon="fa-solid fa-bars" />
            </button>
          </div>
          <div className="header-navigation d-flex align-items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="btn btn-sm header-item"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              <FontAwesomeIcon icon={isDark ? "fa-solid fa-sun" : "fa-solid fa-moon"} />
            </button>
            <button type="button" className="btn btn-sm header-item" aria-label="Account">
              <FontAwesomeIcon icon="fa-solid fa-user" />
            </button>
            <button type="button" className="btn btn-sm header-item" aria-label="Settings">
              <FontAwesomeIcon icon="fa-solid fa-gear" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header;
