import { Link, NavLink } from "react-router-dom";
import { businessInfo } from "../data/businessData";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-primary shadow-sm" data-bs-theme="dark">
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
          {/* Custom SVG Logo Emblem */}
          <span
            className="d-inline-flex align-items-center justify-content-center rounded-circle bg-warning text-dark"
            style={{ width: "36px", height: "36px" }}
            aria-hidden="true"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#1f5c3a" strokeWidth="2.2" />
              <path
                d="M7 14.5C9.5 10.5 14.5 9.5 17.5 9.5C16.5 13.5 13 16.5 7 14.5Z"
                fill="#1f5c3a"
              />
              <path
                d="M7 14.5C10.5 13 13.5 11.5 17.5 9.5"
                stroke="#e9c46a"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </span>

          <div className="d-flex flex-column lh-1">
            <span>{businessInfo.name}</span>
            <small className="text-warning" style={{ fontSize: "0.68rem", letterSpacing: "0.5px" }}>
              PAMPANGA’S BEST KAKANIN • EST. {businessInfo.foundedYear}
            </small>
          </div>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-2">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/menu">
                Menu
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/about">
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/team">
                Team
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/contact">
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}