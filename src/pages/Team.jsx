import { Link } from "react-router-dom";
import { teamMembers } from "../data/teamData";
import { businessInfo } from "../data/businessData";

export default function Team() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-light border-bottom py-5">
        <div className="container">
          <span className="badge bg-primary mb-2 px-3 py-2">
            The People Behind the Kitchen
          </span>
          <h1 className="display-5 fw-bold text-dark mb-3">
            Meet the {businessInfo.name} Team
          </h1>
          <p className="lead text-muted mb-0" style={{ maxWidth: "700px" }}>
            From traditional kakanin artisans to branch managers across Pampanga,
            meet the dedicated team keeping Kapampangan culinary traditions alive.
          </p>
        </div>
      </section>

      {/* Team Members Grid */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {teamMembers.map((member) => (
              <div className="col-md-6 col-lg-3" key={member.id}>
                <div className="card h-100 border-0 shadow-sm text-center">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="card-img-top"
                    style={{ height: "240px", objectFit: "cover" }}
                  />
                  <div className="card-body d-flex flex-column">
                    <span className="badge bg-secondary text-dark align-self-center mb-2">
                      {member.branch || "Headquarters"}
                    </span>
                    <h5 className="card-title fw-bold mb-1">{member.name}</h5>
                    <p className="text-primary fw-semibold small mb-3">
                      {member.role}
                    </p>
                    <p className="card-text text-muted small flex-grow-1 mb-0">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team Callout */}
      <section className="bg-light border-top py-5">
        <div className="container text-center">
          <h3 className="fw-bold mb-2">Passionate About Kapampangan Food?</h3>
          <p className="text-muted mx-auto mb-4" style={{ maxWidth: "580px" }}>
            We are always looking for enthusiastic kitchen staff, counter crew, and
            branch supervisors across our Pampanga locations.
          </p>
          <Link to="/contact" className="btn btn-primary px-4">
            Get in Touch With Us
          </Link>
        </div>
      </section>
    </div>
  );
}