import { useState } from "react";
import { businessInfo } from "../data/businessData";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    branch: businessInfo.branches[0]?.name || "",
    inquiryType: "General Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      {/* Page Header */}
      <section className="bg-light border-bottom py-5">
        <div className="container">
          <span className="badge bg-primary mb-2 px-3 py-2">
            Visit or Message Us
          </span>
          <h1 className="display-5 fw-bold text-dark mb-3">
            Branches & Contact
          </h1>
          <p className="lead text-muted mb-0" style={{ maxWidth: "700px" }}>
            Reach out for bilao pre-orders, catering inquiries, feedback, or drop
            by any of our {businessInfo.name} locations across Pampanga.
          </p>
        </div>
      </section>

      {/* Main Content: Branch Directory & Inquiry Form */}
      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            {/* Left Column: Pampanga Branches */}
            <div className="col-lg-5">
              <h3 className="fw-bold mb-3">Our Pampanga Branches</h3>
              <p className="text-muted small mb-4">
                Walk-ins and advance celebration orders are welcome at all branches.
              </p>

              <div className="d-flex flex-column gap-3 mb-4">
                {businessInfo.branches.map((branch) => (
                  <div className="card border-0 shadow-sm" key={branch.id}>
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-1">
                        <h5 className="card-title fw-bold text-primary mb-0">
                          {branch.name}
                        </h5>
                        <span className="badge bg-light text-dark border">
                          Open Daily
                        </span>
                      </div>
                      <p className="small text-muted mb-2">{branch.address}</p>
                      <div className="small">
                        <div>
                          <strong>Phone:</strong> {branch.phone}
                        </div>
                        <div>
                          <strong>Hours:</strong> {branch.hours}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Direct Contact Card */}
              <div className="card bg-light border-0 p-3">
                <div className="card-body">
                  <h6 className="fw-bold text-uppercase mb-2">Direct Channels</h6>
                  <p className="small mb-1">
                    <strong>Email:</strong> {businessInfo.contactEmail}
                  </p>
                  <p className="small mb-1">
                    <strong>Facebook:</strong> {businessInfo.socialHandles.facebook}
                  </p>
                  <p className="small mb-0">
                    <strong>Instagram:</strong> {businessInfo.socialHandles.instagram}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Inquiry Form */}
            <div className="col-lg-7">
              <div className="card border-0 shadow-sm p-4">
                <div className="card-body">
                  <h3 className="fw-bold mb-2">Send Us a Message</h3>
                  <p className="text-muted small mb-4">
                    Planning an event or reserving party trays? Fill out the form below
                    and our branch team will get back to you.
                  </p>

                  {submitted ? (
                    <div className="alert alert-success" role="alert">
                      <h5 className="alert-heading fw-bold">
                        Inquiry Sent to {formData.branch}!
                      </h5>
                      <p className="mb-3 small">
                        Thank you, <strong>{formData.name}</strong>. We have logged your{" "}
                        <strong>{formData.inquiryType}</strong> and will reply to{" "}
                        <strong>{formData.email}</strong> shortly.
                      </p>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-success"
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            name: "",
                            email: "",
                            branch: businessInfo.branches[0]?.name || "",
                            inquiryType: "General Inquiry",
                            message: "",
                          });
                        }}
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit}>
                      <div className="row g-3">
                        <div className="col-md-6">
                          <label htmlFor="contactName" className="form-label fw-semibold">
                            Full Name
                          </label>
                          <input
                            id="contactName"
                            name="name"
                            type="text"
                            className="form-control"
                            placeholder="Juan Dela Cruz"
                            value={formData.name}
                            onChange={handleChange}
                            required
                          />
                        </div>

                        <div className="col-md-6">
                          <label htmlFor="contactEmail" className="form-label fw-semibold">
                            Email Address
                          </label>
                          <input
                            id="contactEmail"
                            name="email"
                            type="email"
                            className="form-control"
                            placeholder="juan@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                          />
                        </div>

                        <div className="col-md-6">
                          <label htmlFor="contactBranch" className="form-label fw-semibold">
                            Preferred Branch
                          </label>
                          <select
                            id="contactBranch"
                            name="branch"
                            className="form-select"
                            value={formData.branch}
                            onChange={handleChange}
                          >
                            {businessInfo.branches.map((branch) => (
                              <option key={branch.id} value={branch.name}>
                                {branch.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="col-md-6">
                          <label htmlFor="inquiryType" className="form-label fw-semibold">
                            Inquiry Type
                          </label>
                          <select
                            id="inquiryType"
                            name="inquiryType"
                            className="form-select"
                            value={formData.inquiryType}
                            onChange={handleChange}
                          >
                            <option value="General Inquiry">General Inquiry</option>
                            <option value="Bilao / Party Tray Pre-Order">
                              Bilao / Party Tray Pre-Order
                            </option>
                            <option value="Event Catering">Event Catering</option>
                            <option value="Careers / Hiring">Careers / Hiring</option>
                          </select>
                        </div>

                        <div className="col-12">
                          <label htmlFor="contactMessage" className="form-label fw-semibold">
                            Message or Order Details
                          </label>
                          <textarea
                            id="contactMessage"
                            name="message"
                            rows="4"
                            className="form-control"
                            placeholder="Include preferred pickup date, items, or questions..."
                            value={formData.message}
                            onChange={handleChange}
                            required
                          ></textarea>
                        </div>

                        <div className="col-12">
                          <button type="submit" className="btn btn-primary btn-lg px-4">
                            Submit Inquiry
                          </button>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}