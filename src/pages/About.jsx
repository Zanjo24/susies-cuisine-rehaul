import { Link } from "react-router-dom";
import { businessInfo } from "../data/businessData";

export default function About() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-light border-bottom py-5">
        <div className="container">
          <span className="badge bg-primary mb-2 px-3 py-2">
            Our Kapampangan Heritage
          </span>
          <h1 className="display-5 fw-bold text-dark mb-3">
            About {businessInfo.name}
          </h1>
          <p className="lead text-muted mb-0" style={{ maxWidth: "720px" }}>
            {businessInfo.story}
          </p>
        </div>
      </section>

      {/* Mission & Origin Story */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4 align-items-stretch">
            <div className="col-lg-6">
              <div className="card h-100 border-0 shadow-sm p-4">
                <div className="card-body">
                  <span className="text-uppercase text-primary fw-bold small">
                    Founded in {businessInfo.foundedYear} • {businessInfo.originPlace}
                  </span>
                  <h3 className="fw-bold mt-2 mb-3">A Tradition of Home-Cooked Comfort</h3>
                  <p className="text-muted mb-3">
                    What began as a small family kitchen preparing traditional rice cakes
                    and merienda delicacies for neighbors in Pampanga has grown into a
                    trusted name for authentic Kapampangan flavors.
                  </p>
                  <p className="text-muted mb-0">
                    Every batch of kakanin and savory noodle dish reflects decades of
                    refined recipes, balanced sweetness, and attention to texture that
                    families bring home for everyday snacks and milestone celebrations.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card h-100 bg-primary text-white border-0 shadow-sm p-4">
                <div className="card-body d-flex flex-column justify-content-between">
                  <div>
                    <span className="text-uppercase text-warning fw-bold small">
                      Our Mission
                    </span>
                    <h3 className="fw-bold mt-2 mb-3">
                      Preserving Kapampangan Culinary Roots
                    </h3>
                    <p className="lead mb-4">{businessInfo.mission}</p>
                  </div>
                  <div>
                    <Link to="/menu" className="btn btn-light text-primary fw-semibold">
                      Explore Our Specialties
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-light border-top border-bottom py-5">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="fw-bold">What Guides Our Kitchen</h2>
            <p className="text-muted mb-0">
              Three principles behind every tray and box that leaves our stores.
            </p>
          </div>

          <div className="row g-4">
            {businessInfo.values.map((value, index) => (
              <div className="col-md-4" key={index}>
                <div className="card h-100 border-0 shadow-sm p-3">
                  <div className="card-body">
                    <span className="badge bg-secondary text-dark mb-2">
                      0{index + 1}
                    </span>
                    <h5 className="fw-bold text-dark mb-2">{value.title}</h5>
                    <p className="text-muted small mb-0">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Historical Milestones Timeline */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Our Journey Through the Decades</h2>
            <p className="text-muted mb-0">
              Key milestones from our Pampanga beginnings to today.
            </p>
          </div>

          <div className="row g-4">
            {businessInfo.milestones.map((milestone, index) => (
              <div className="col-md-6 col-lg-3" key={index}>
                <div className="card h-100 border-top border-primary border-4 shadow-sm">
                  <div className="card-body">
                    <span className="badge bg-primary mb-2">{milestone.year}</span>
                    <h5 className="fw-bold">{milestone.title}</h5>
                    <p className="text-muted small mb-0">{milestone.detail}</p>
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