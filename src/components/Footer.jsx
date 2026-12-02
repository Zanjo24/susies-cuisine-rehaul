import { Link } from "react-router-dom";
import { businessInfo } from "../data/businessData";

export default function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-4 mt-auto">
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-4 col-md-6">
            <h5 className="fw-bold text-uppercase">{businessInfo.name}</h5>
            <p className="text-secondary small mb-2">{businessInfo.tagline}</p>
            <p className="small text-light-emphasis mb-0">
              Serving authentic Kapampangan kakanin and savory merienda favorites since{" "}
              {businessInfo.foundedYear}.
            </p>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="fw-semibold text-uppercase mb-3">Quick Links</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li>
                <Link className="link-light text-decoration-none" to="/">
                  Home
                </Link>
              </li>
              <li>
                <Link className="link-light text-decoration-none" to="/menu">
                  Full Menu
                </Link>
              </li>
              <li>
                <Link className="link-light text-decoration-none" to="/about">
                  Our Heritage
                </Link>
              </li>
              <li>
                <Link className="link-light text-decoration-none" to="/team">
                  Meet the Team
                </Link>
              </li>
              <li>
                <Link className="link-light text-decoration-none" to="/contact">
                  Branches & Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-5 col-md-12">
            <h6 className="fw-semibold text-uppercase mb-3">Pampanga Branches</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2 mb-3">
              {businessInfo.branches.map((branch) => (
                <li key={branch.id}>
                  <strong className="text-white">{branch.name}:</strong>{" "}
                  <span className="text-light-emphasis">{branch.address}</span>{" "}
                  <span className="text-secondary">({branch.hours})</span>
                </li>
              ))}
            </ul>
            <p className="small mb-0 text-secondary">
              Email: {businessInfo.contactEmail} • {businessInfo.socialHandles.facebook}
            </p>
          </div>
        </div>

        <hr className="border-secondary my-4" />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center small text-secondary">
          <span>
            © {new Date().getFullYear()} {businessInfo.name}. All rights reserved.
          </span>
          <span>Crafted in Pampanga, Philippines</span>
        </div>
      </div>
    </footer>
  );
}