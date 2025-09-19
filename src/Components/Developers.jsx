import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Developers = () => {
  const [developers, setDevelopers] = useState(() => {
    try {
      const stored = localStorage.getItem("developers");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    bio: "",
    year: "",
    photo: null,
  });

  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const userRole = localStorage.getItem("role");
    if (userRole && userRole.toLowerCase() === "admin") setIsAdmin(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("developers", JSON.stringify(developers));
  }, [developers]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setDevelopers((prev) => [...prev, formData]);
    setFormData({ name: "", role: "", bio: "", year: "", photo: null });
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-5 fw-bold text-primary">DESIGNED AND DEVELOPED BY</h2>

      {/* Developer Cards */}
      <div className="row justify-content-center">
        {developers.map((dev, index) => (
          <div key={index} className="col-12 mb-5">
            <div className="card dev-card shadow-lg rounded-4 p-4 p-lg-5">
              <div className="d-flex flex-column flex-lg-row align-items-center">
                {dev.photo && (
                  <img
                    src={dev.photo}
                    alt={dev.name}
                    className="rounded-circle dev-img mb-4 mb-lg-0 me-lg-4"
                  />
                )}
                <div className="text-center text-lg-start dev-text">
                  <h3 className="fw-bold text-primary mb-2">{dev.name}</h3>
                  <h5 className="text-primary mb-2">{dev.role}</h5>
                  <p className="mb-1">{dev.bio}</p>
                  <p className="fw-semibold">Year: {dev.year}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Admin Form */}
      {isAdmin && (
        <div className="col-12 mx-auto">
          <div className="card p-4 p-lg-5 shadow-lg rounded-4 border-primary">
            <h4 className="mb-4 text-primary">Add Developer</h4>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Role</label>
                <input
                  type="text"
                  name="role"
                  className="form-control"
                  value={formData.role}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Bio</label>
                <textarea
                  name="bio"
                  className="form-control"
                  value={formData.bio}
                  onChange={handleChange}
                  rows="4"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Year</label>
                <input
                  type="text"
                  name="year"
                  className="form-control"
                  value={formData.year}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control"
                  onChange={handlePhotoChange}
                />
              </div>
              <button type="submit" className="btn btn-primary w-100">
                Add Developer
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Styles */}
      <style>{`
        .dev-card {
          background: linear-gradient(145deg, #ffffff, #e0e8f0);
          transition: transform 0.3s, box-shadow 0.3s;
          min-height: 300px;
          width: 100%;
          overflow: hidden;
        }
        .dev-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.25);
        }
        .dev-img {
          width: 200px;
          height: 200px;
          object-fit: cover;
          flex-shrink: 0;
        }
        .dev-text {
          word-wrap: break-word;
          overflow-wrap: break-word;
          word-break: break-word;
          max-width: 100%;
        }
        .dev-text h3 {
          font-size: 1.8rem;
        }
        .dev-text h5 {
          font-size: 1.2rem;
        }
        .dev-text p {
          font-size: 1rem;
        }

        @media (max-width: 1200px) {
          .dev-img { width: 180px; height: 180px; }
          .dev-text h3 { font-size: 1.6rem; }
          .dev-text h5 { font-size: 1.1rem; }
        }
        @media (max-width: 992px) {
          .dev-img { width: 160px; height: 160px; }
          .dev-text h3 { font-size: 1.5rem; }
          .dev-text h5 { font-size: 1rem; }
        }
        @media (max-width: 768px) {
          .dev-img { width: 140px; height: 140px; }
          .dev-text h3 { font-size: 1.4rem; }
          .dev-text h5 { font-size: 0.95rem; }
        }
        @media (max-width: 576px) {
          .dev-img { width: 120px; height: 120px; }
          .dev-text h3 { font-size: 1.3rem; }
          .dev-text h5 { font-size: 0.9rem; }
          .dev-text p { font-size: 0.85rem; }
          .dev-card { padding: 2rem 1.5rem; }
        }
      `}</style>
    </div>
  );
};

export default Developers;
