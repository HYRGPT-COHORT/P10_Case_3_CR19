import React from "react";

const Navbar = ({ searchTerm, setSearchTerm }) => {
  return (
    <nav
      className="d-flex justify-content-between align-items-center px-4 py-2 app-navbar"
      style={{
        backgroundColor: "#000000",
        color: "#fff",
      }}
    >
      <div style={{ width: "300px" }}>
        {typeof setSearchTerm === "function" ? (
          <input
            type="search"
            className="form-control"
            placeholder="Search issues..."
            value={searchTerm || ""}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              borderRadius: "20px",
              border: "none",
              paddingLeft: "15px",
            }}
          />
        ) : null}
      </div>

      <div>
        <h5 className="mb-0" style={{ fontWeight: "600", color: "#fff" }}>
          Issue Tracking System
        </h5>
      </div>
    </nav>
  );
};

export default Navbar;