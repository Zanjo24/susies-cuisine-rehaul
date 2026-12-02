import { useState } from "react";
import { Link } from "react-router-dom";
import { menuCategories, menuItems } from "../data/menuData";
import { businessInfo } from "../data/businessData";

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      {/* Page Header */}
      <section className="bg-light border-bottom py-5">
        <div className="container">
          <span className="badge bg-primary mb-2 px-3 py-2">
            Authentic Kapampangan Specialties
          </span>
          <h1 className="display-5 fw-bold text-dark mb-2">Our Menu</h1>
          <p className="lead text-muted mb-0" style={{ maxWidth: "680px" }}>
            Explore traditional kakanin, savory merienda favorites, and celebration
            trays prepared fresh across {businessInfo.name} branches.
          </p>
        </div>
      </section>

      {/* Filter Controls & Menu Grid */}
      <section className="py-5">
        <div className="container">
          {/* Category Pills & Search Bar */}
          <div className="row g-3 align-items-center justify-content-between mb-4">
            <div className="col-lg-8">
              <div className="d-flex flex-wrap gap-2">
                {menuCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`btn ${
                      selectedCategory === category
                        ? "btn-primary"
                        : "btn-outline-primary"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="col-lg-4">
              <input
                type="text"
                className="form-control"
                placeholder="Search kakanin, pancit, bilao..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search menu items"
              />
            </div>
          </div>

          {/* Results Count */}
          <p className="text-muted small mb-4">
            Showing <strong>{filteredItems.length}</strong>{" "}
            {filteredItems.length === 1 ? "item" : "items"}
            {selectedCategory !== "All" && (
              <>
                {" "}
                in <strong>{selectedCategory}</strong>
              </>
            )}
          </p>

          {/* Menu Cards Grid */}
          {filteredItems.length === 0 ? (
            <div className="alert alert-secondary text-center py-4">
              <h5 className="fw-bold mb-1">No matching dishes found</h5>
              <p className="mb-3 small">
                Try clearing your search term or switching back to all categories.
              </p>
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchTerm("");
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="row g-4">
              {filteredItems.map((item) => (
                <div className="col-md-6 col-lg-4" key={item.id}>
                  <div className="card h-100 shadow-sm border-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="card-img-top"
                      style={{ height: "210px", objectFit: "cover" }}
                    />
                    <div className="card-body d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-center gap-2 mb-2">
                        <span className="badge bg-light text-dark border">
                          {item.category}
                        </span>
                        {item.badge && (
                          <span className="badge bg-success">{item.badge}</span>
                        )}
                      </div>

                      <h5 className="card-title fw-bold mb-2">{item.name}</h5>
                      <p className="card-text text-muted small flex-grow-1">
                        {item.description}
                      </p>

                      <div className="d-flex justify-content-between align-items-center pt-3 border-top mt-2">
                        <span className="fs-5 fw-bold text-primary">
                          ₱{item.price}
                        </span>
                        <Link
                          to="/contact"
                          className="btn btn-sm btn-outline-primary"
                        >
                          Inquire / Order
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}