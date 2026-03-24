import React, { useEffect, useState } from "react";
import { getIssueById, updateIssue } from "../../services/issueService";
import { getAllUsers } from "../../services/userService";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { toast } from "react-toastify";

const getUserOptionValue = (user) => String(user?.id ?? user?.userId ?? "");

const EditIssue = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const selectedProject = location.state?.selectedProject;

  const [issue, setIssue] = useState(null);
  const [users, setUsers] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    getIssueById(id).then((res) => {
      setIssue({
        ...res,
        assignee: String(res.assignee ?? res.assigneeId ?? ""),
      });
    });

    getAllUsers().then(setUsers);
  }, [id]);

  const validateForm = () => {
    const nextErrors = {};

    if (!issue?.summary?.trim()) nextErrors.summary = "Summary is required";
    if (!issue?.description?.trim())
      nextErrors.description = "Description is required";
    if (!String(issue?.assignee ?? ""))
      nextErrors.assignee = "Assignee is required";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await updateIssue(id, issue);
      toast.success("Issue Updated Successfully!");
      navigate("/owner/dashboard", {
        state: { selectedProject: selectedProject || issue.project },
      });
    } catch (err) {
      toast.error(typeof err === "string" ? err : "Failed to update issue");
    }
  };

  if (!issue) return <p className="p-4">Loading...</p>;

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
              Edit Issue
            </h3>

            <form onSubmit={handleUpdate}>
              {/* Summary */}
              <div className="mb-3">
                <label className="form-label">Summary *</label>
                <input
                  className={`form-control ${errors.summary ? "is-invalid" : ""}`}
                  value={issue.summary}
                  onChange={(e) => {
                    setIssue({ ...issue, summary: e.target.value });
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
                  value={issue.description}
                  onChange={(e) => {
                    setIssue({ ...issue, description: e.target.value });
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
                    value={issue.priority}
                    onChange={(e) =>
                      setIssue({ ...issue, priority: e.target.value })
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
                    value={issue.status}
                    onChange={(e) =>
                      setIssue({ ...issue, status: e.target.value })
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
                    value={issue.type}
                    onChange={(e) =>
                      setIssue({ ...issue, type: e.target.value })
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
                    value={String(issue.assignee ?? "")}
                    onChange={(e) => {
                      setIssue({ ...issue, assignee: e.target.value });
                      if (errors.assignee) {
                        setErrors({ ...errors, assignee: "" });
                      }
                    }}
                  >
                    <option value="">Select Assignee</option>
                    {users.map((u) => (
                      <option key={getUserOptionValue(u)} value={getUserOptionValue(u)}>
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
                    value={issue.sprint || ""}
                    onChange={(e) =>
                      setIssue({ ...issue, sprint: e.target.value })
                    }
                  />
                </div>

                {/* Story Points */}
                <div className="col-md-6">
                  <label className="form-label">Story Points</label>
                  <input
                    type="number"
                    className="form-control"
                    value={issue.storyPoint || 0}
                    onChange={(e) =>
                      setIssue({ ...issue, storyPoint: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Tags */}
              <div className="mb-3">
                <label className="form-label">Tags</label>
                <input
                  className="form-control"
                  value={issue.tags || ""}
                  onChange={(e) =>
                    setIssue({ ...issue, tags: e.target.value })
                  }
                />
              </div>

              {/* Submit */}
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
                  Update Issue
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditIssue;