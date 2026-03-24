import React, { useState } from "react";
import { createProject } from "../../services/projectService";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { toast } from "react-toastify";
import {
  getTodayDateString,
  validateProjectDates,
} from "../../utils/projectDateValidation";

const CreateProject = () => {
  const navigate = useNavigate();
  const today = getTodayDateString();

  const user = JSON.parse(localStorage.getItem("user"));
  const ownerId = user?.id;

  const [formData, setFormData] = useState({
    projectName: "",
    startDate: "",
    endDate: "",
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.projectName.trim()) {
      nextErrors.projectName = "Project name is required";
    }
    if (!formData.startDate) {
      nextErrors.startDate = "Start date is required";
    }
    if (!formData.endDate) {
      nextErrors.endDate = "End date is required";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (!ownerId) {
      toast.error("User not found. Please login again.");
      return;
    }

    const dateValidationMessage = validateProjectDates(formData);
    if (dateValidationMessage) {
      toast.error(dateValidationMessage);
      return;
    }

    const projectData = {
      projectName: formData.projectName,
      ownerId: Number(ownerId),
      startDate: formData.startDate || null,
      endDate: formData.endDate || null,
    };

    try {
      await createProject(projectData);
      toast.success("Project Created!");
      navigate("/owner/dashboard");
    } catch (err) {
      console.error(err);
      toast.error(typeof err === "string" ? err : "Failed to create project");
    }
  };

  return (
    <div className="d-flex app-sidebar-layout">
      <Sidebar />

      <div className="flex-grow-1 app-sidebar-content">
        <Navbar />

        <div
          className="p-4 app-main-section"
          style={{ backgroundColor: "#E8E2DB", minHeight: "100vh" }}
        >
          <div
            className="card shadow-sm border-0 p-4"
            style={{ maxWidth: "500px", margin: "auto" }}
          >
            <h3 className="text-center mb-4" style={{ color: "#1A3263" }}>
              Create Project
            </h3>

            <form onSubmit={handleSubmit}>
              {/* Project Name */}
              <div className="mb-3">
                <label className="form-label">Project Name *</label>
                <input
                  className={`form-control ${
                    errors.projectName ? "is-invalid" : ""
                  }`}
                  placeholder="Enter project name"
                  value={formData.projectName}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      projectName: e.target.value,
                    });
                    if (errors.projectName) {
                      setErrors({ ...errors, projectName: "" });
                    }
                  }}
                />
                {errors.projectName && (
                  <div className="invalid-feedback">{errors.projectName}</div>
                )}
              </div>

              {/* Start Date */}
              <div className="mb-3">
                <label className="form-label">Start Date *</label>
                <input
                  type="date"
                  className={`form-control ${
                    errors.startDate ? "is-invalid" : ""
                  }`}
                  min={today}
                  value={formData.startDate}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      startDate: e.target.value,
                    });
                    if (errors.startDate) {
                      setErrors({ ...errors, startDate: "" });
                    }
                  }}
                />
                {errors.startDate && (
                  <div className="invalid-feedback">{errors.startDate}</div>
                )}
              </div>

              {/* End Date */}
              <div className="mb-3">
                <label className="form-label">End Date *</label>
                <input
                  type="date"
                  className={`form-control ${errors.endDate ? "is-invalid" : ""}`}
                  min={formData.startDate || today}
                  value={formData.endDate}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      endDate: e.target.value,
                    });
                    if (errors.endDate) {
                      setErrors({ ...errors, endDate: "" });
                    }
                  }}
                />
                {errors.endDate && (
                  <div className="invalid-feedback">{errors.endDate}</div>
                )}
                <small className="text-muted">
                  End date cannot be earlier than start date.
                </small>
              </div>

              <div className="d-flex gap-2 mt-3">
                <button
                  type="button"
                  className="btn btn-outline-secondary w-50"
                  onClick={() => navigate(-1)}
                >
                  Back
                </button>

                <button
                  type="submit"
                  className="btn w-50"
                  style={{
                    backgroundColor: "#1A3263",
                    color: "#fff",
                  }}
                >
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateProject;