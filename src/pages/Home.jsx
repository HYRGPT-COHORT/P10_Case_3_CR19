import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const features = [
    {
      icon: "bi-kanban",
      title: "Project Management",
      desc: "Manage multiple projects and organize workflows efficiently.",
    },
    {
      icon: "bi-bug",
      title: "Issue Tracking",
      desc: "Track bugs, tasks, and features with priorities and statuses.",
    },
    {
      icon: "bi-people",
      title: "User Assignments",
      desc: "Assign issues and collaborate with team members seamlessly.",
    },
    {
      icon: "bi-lightning",
      title: "Fast & Responsive",
      desc: "Built with microservices for speed and scalability.",
    },
    {
      icon: "bi-shield-lock",
      title: "Secure System",
      desc: "Enterprise-grade security with reliable architecture.",
    },
    {
      icon: "bi-bar-chart",
      title: "Analytics",
      desc: "Gain insights with reports and issue tracking metrics.",
    },
  ];

  const steps = ["Sign Up", "Create Project", "Track Issues", "Collaborate"];

  return (
    <div>
      {/* Hero section */}
      <section
        className="py-5 text-white"
        style={{
          background: "linear-gradient(135deg, #152952 0%, #1a3263 55%, #547792 100%)",
        }}
      >
        <div className="container text-center">
          <h1 className="display-4 fw-bold mb-3">Issue Tracking System</h1>
          <p className="lead mb-4 mx-auto" style={{ maxWidth: "760px" }}>
            A modern microservices-based platform to manage projects,
            track issues, and collaborate efficiently with your team.
          </p>

          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <button
              className="btn btn-warning btn-lg px-4 fw-semibold"
              style={{ minWidth: "170px" }}
              onClick={() => navigate("/signup")}
            >
              Get Started
            </button>

            <button
              className="btn btn-outline-light btn-lg px-4 fw-semibold"
              style={{ minWidth: "170px" }}
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container py-5">
        <h2 className="text-center mb-5 fw-bold">Key Features</h2>

        <div className="row g-4">
          {features.map((f, i) => (
            <div className="col-md-4" key={i}>
              <div
                className="card h-100 shadow-sm text-center p-4"
                style={{ border: "1px solid rgba(84, 119, 146, 0.15)", borderRadius: "14px" }}
              >
                <div className="mb-3" style={{ fontSize: "2rem", color: "#547792" }}>
                  <i className={`bi ${f.icon}`}></i>
                </div>
                <h5 className="fw-bold mb-2">{f.title}</h5>
                <p className="text-muted">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
          <section className="py-5 bg-white">
        <div className="container">
              <h2 className="text-center mb-5 fw-bold">How It Works</h2>

          <div className="row text-center g-4">
            {steps.map((step, i) => (
              <div className="col-md-3" key={i}>
                    <div
                      className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center text-white fw-bold"
                      style={{ width: "64px", height: "64px", backgroundColor: "#547792" }}
                    >
                  {i + 1}
                </div>
                <h6 className="fw-bold">{step}</h6>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="container py-5 text-center">
        <h2 className="fw-bold mb-3">Ready to Get Started?</h2>
        <p className="text-muted mb-4">
          Start managing your projects and issues efficiently today.
        </p>

        <button
          className="btn btn-warning btn-lg px-5"
          onClick={() => navigate("/signup")}
        >
          Create Free Account
        </button>
      </section>

      {/* Footer */}
      <footer className="py-4" style={{ backgroundColor: "#152952" }}>
        <div className="container d-flex justify-content-between flex-wrap">
          <div>
            <h5 className="mb-1 text-white">Issue Tracking System</h5>
            <small className="text-secondary">Spring Boot Microservices Architecture</small>
          </div>
          <div>
            <small className="text-white">© 2026 ITS. All rights reserved.</small>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;