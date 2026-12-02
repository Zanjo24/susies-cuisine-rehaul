import { Link } from "react-router-dom";
import { businessInfo } from "../data/businessData";
import { menuItems } from "../data/menuData";

export default function Home() {
  const featuredItems = menuItems.filter((item) => item.featured);

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-light border-bottom py-5">
        <div className="container py-lg-4">
          <div className="row align-items-center gy-4">
            <div className="col-lg-7">
              <span className="badge bg-primary mb-3 px-3 py-2">
                Serving {businessInfo.originPlace} Since {businessInfo.foundedYear}
              </span>
              <h1 className="display-4 fw-bold text-dark mb-3">
                {businessInfo.tagline}
              </h1>
              <p className="lead text-muted mb-4">
                {businessInfo.story}
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/menu" className="btn btn-primary btn-lg px-4">
                  Explore Full Menu
                </Link>
                <Link to="/contact" className="btn btn-outline-secondary btn-lg px-4">
                  Find a Branch
                </Link>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="card border-0 shadow-sm overflow-hidden">
                <img
                  src={featuredItems[0]?.image}
                  alt={featuredItems[0]?.name || "Kapampangan Kakanin"}
                  className="card-img-top"
                  style={{ height: "320px", objectFit: "cover" }}
                />
                <div className="card-body bg-white">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <span className="badge bg-warning text-dark mb-1">House Signature</span>
                      <h5 className="card-title mb-0 fw-bold">{featuredItems[0]?.name}</h5>
                    </div>
                    <span className="fs-5 fw-bold text-primary">
                      ₱{featuredItems[0]?.price}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Specialties */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4">
            <div>
              <h2 className="fw-bold mb-1">Kapampangan Favorites</h2>
              <p className="text-muted mb-0">
                Handcrafted delicacies and merienda staples loved across Pampanga.
              </p>
            </div>
            <Link to="/menu" className="btn btn-link text-decoration-none fw-semibold px-0 mt-2 mt-md-0">
              View All Dishes →
            </Link>
          </div>

          <div className="row g-4">
            {featuredItems.map((item) => (
              <div className="col-md-6 col-lg-3" key={item.id}>
                <div className="card h-100 shadow-sm border-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="card-img-top"
                    style={{ height: "190px", objectFit: "cover" }}
                  />
                  <div className="card-body d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                      <span className="badge bg-light text-dark border">{item.category}</span>
                      {item.badge && (
                        <span className="badge bg-success">{item.badge}</span>
                      )}
                    </div>
                    <h5 className="card-title fw-bold">{item.name}</h5>
                    <p className="card-text text-muted small flex-grow-1">
                      {item.description}
                    </p>
                    <div className="d-flex justify-content-between align-items-center pt-2 border-top mt-2">
                      <span className="fw-bold text-primary fs-5">₱{item.price}</span>
                      <Link to="/menu" className="btn btn-sm btn-outline-primary">
                        Order Info
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values / Why Choose Us */}
      <section className="bg-light py-5 border-top">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="fw-bold">Why Families Choose {businessInfo.name}</h2>
            <p className="text-muted mx-auto" style={{ maxWidth: "620px" }}>
              {businessInfo.mission}
            </p>
          </div>

          <div className="row g-4">
            {businessInfo.values.map((val, index) => (
              <div className="col-md-4" key={index}>
                <div className="card h-100 border-0 shadow-sm p-3">
                  <div className="card-body">
                    <h5 className="fw-bold text-primary mb-2">{val.title}</h5>
                    <p className="text-muted small mb-0">{val.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}