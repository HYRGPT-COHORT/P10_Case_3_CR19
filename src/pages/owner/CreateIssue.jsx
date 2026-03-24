import React, { useState, useEffect } from "react";
import { createIssue } from "../../services/issueService";
import { getAllUsers } from "../../services/userService";
import { useNavigate, useLocation } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { toast } from "react-toastify";

const CreateIssue = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user"));
  const projectId = location.state?.projectId;
  const createdBy = user?.id;

  const [users, setUsers] = useState([]);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    summary: "",
    description: "",
    priority: "MEDIUM",
    status: "TO_DO",
    type: "BUG",
    assignee: "",
    sprint: "",
    storyPoint: 0,
    tags: "",
  });

  useEffect(() => {
    getAllUsers()
      .then((res) => setUsers(res || []))
      .catch((err) => console.error(err));
  }, []);

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.summary.trim()) nextErrors.summary = "Summary is required";
    if (!formData.description.trim())
      nextErrors.description = "Description is required";
    if (!formData.assignee) nextErrors.assignee = "Assignee is required";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (!projectId) {
      toast.error("Project not selected");
      return;
    }

    const issueData = {
      project: Number(projectId),
      assignee: Number(formData.assignee),
      createdBy: Number(createdBy),
      summary: formData.summary,
      description: formData.description,
      status: formData.status,
      priority: formData.priority,
      type: formData.type,
      sprint: formData.sprint || null,
      storyPoint: Number(formData.storyPoint),
      tags: formData.tags || null,
    };

    console.log("FINAL ISSUE PAYLOAD:", issueData);

    try {
      await createIssue(issueData);
      toast.success("Issue Created Successfully!");
      navigate("/owner/dashboard");
    } catch (err) {
      console.error(err);
      toast.error("Failed to create issue");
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
            style={{ maxWidth: "650px", margin: "auto" }}
          >
            <h3 className="text-center mb-4" style={{ color: "#1A3263" }}>
              Create Issue
            </h3>

            <form onSubmit={handleSubmit}>
              {/* Summary */}
              <div className="mb-3">
                <label className="form-label">Summary *</label>
                <input
                  className={`form-control ${errors.summary ? "is-invalid" : ""}`}
                  value={formData.summary}
                  onChange={(e) => {
                    setFormData({ ...formData, summary: e.target.value });
                    if (errors.summary) {
                      setErrors({ ...errors, summary: "" });
                    }
                  }}
                />
                {errors.summary && (
                  <div className="invalid-feedback">{errors.summary}</div>
                )}
              </div>

              {/* Description */}
              <div className="mb-3">
                <label className="form-label">Description *</label>
                <textarea
                  className={`form-control ${
                    errors.description ? "is-invalid" : ""
                  }`}
                  rows="3"
                  value={formData.description}
                  onChange={(e) => {
                    setFormData({ ...formData, description: e.target.value });
                    if (errors.description) {
                      setErrors({ ...errors, description: "" });
                    }
                  }}
                />
                {errors.description && (
                  <div className="invalid-feedback">{errors.description}</div>
                )}
              </div>

              <div className="row g-3">
                {/* Priority */}
                <div className="col-md-6">
                  <label className="form-label">Priority *</label>
                  <select
                    className="form-select"
                    value={formData.priority}
                    onChange={(e) =>
                      setFormData({ ...formData, priority: e.target.value })
                    }
                  >
                    <option value="LOW">LOW</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HIGH">HIGH</option>
                  </select>
                </div>

                {/* Status */}
                <div className="col-md-6">
                  <label className="form-label">Status *</label>
                  <select
                    className="form-select"
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                  >
                    <option value="TO_DO">TO_DO</option>
                    <option value="DEVELOPMENT">DEVELOPMENT</option>
                    <option value="TESTING">TESTING</option>
                    <option value="COMPLETED">COMPLETED</option>
                  </select>
                </div>
              </div>

              <div className="row g-3 mt-1">
                {/* Type */}
                <div className="col-md-6">
                  <label className="form-label">Type *</label>
                  <select
                    className="form-select"
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value })
                    }
                  >
                    <option value="BUG">BUG</option>
                    <option value="TASK">TASK</option>
                    <option value="STORY">STORY</option>
                  </select>
                </div>

                {/* Assignee */}
                <div className="col-md-6">
                  <label className="form-label">Assign To *</label>
                  <select
                    className={`form-select ${errors.assignee ? "is-invalid" : ""}`}
                    value={formData.assignee}
                    onChange={(e) => {
                      setFormData({ ...formData, assignee: e.target.value });
                      if (errors.assignee) {
                        setErrors({ ...errors, assignee: "" });
                      }
                    }}
                  >
                    <option value="">Select Assignee</option>
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name}
                      </option>
                    ))}
                  </select>
                  {errors.assignee && (
                    <div className="invalid-feedback">{errors.assignee}</div>
                  )}
                </div>
              </div>

              <div className="row g-3 mt-1">
                {/* Sprint */}
                <div className="col-md-6">
                  <label className="form-label">Sprint</label>
                  <input
                    className="form-control"
                    placeholder="Sprint name (optional)"
                    value={formData.sprint}
                    onChange={(e) =>
                      setFormData({ ...formData, sprint: e.target.value })
                    }
                  />
                </div>

                {/* Story Points */}
                <div className="col-md-6">
                  <label className="form-label">Story Points</label>
                  <input
                    type="number"
                    className="form-control"
                    value={formData.storyPoint}
                    onChange={(e) =>
                      setFormData({ ...formData, storyPoint: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Tags */}
              <div className="mb-3">
                <label className="form-label">Tags</label>
                <input
                  className="form-control"
                  placeholder="Comma separated (e.g. bug,frontend)"
                  value={formData.tags}
                  onChange={(e) =>
                    setFormData({ ...formData, tags: e.target.value })
                  }
                />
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
                  Create Issue
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateIssue;