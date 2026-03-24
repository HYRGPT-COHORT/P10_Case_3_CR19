import React, { useEffect, useState } from "react";
import { getIssueById, updateIssue } from "../../services/issueService";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { toast } from "react-toastify";

const IssueDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const selectedProject = location.state?.selectedProject;

  const [issue, setIssue] = useState(null);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }

    navigate("/owner/dashboard", {
      state: selectedProject ? { selectedProject } : undefined,
    });
  };

  useEffect(() => {
    getIssueById(id).then(setIssue);
  }, [id]);

  const updateStatus = async (status) => {
    try {
      await updateIssue(id, { ...issue, status });
      const updated = await getIssueById(id);
      setIssue(updated);
      toast.success("Status Updated!");
    } catch (err) {
      toast.error(typeof err === "string" ? err : "Failed to update status");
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
            style={{ borderLeft: "5px solid #547792" }}
          >
            <h3 style={{ color: "#1A3263" }}>{issue.summary}</h3>

            <p className="text-muted mt-2">{issue.description}</p>

            <div className="mt-3">
              <span className="badge bg-warning text-dark me-2">
                {issue.priority}
              </span>
              <span className="badge bg-secondary">
                {issue.status}
              </span>
            </div>

            {/* Status Buttons */}
            <div className="mt-4 d-flex flex-wrap gap-2">
              <button
                className="btn btn-outline-secondary"
                onClick={() => updateStatus("TO_DO")}
              >
                To Do
              </button>

              <button
                className="btn btn-outline-primary"
                onClick={() => updateStatus("DEVELOPMENT")}
              >
                Development
              </button>

              <button
                className="btn btn-outline-warning"
                onClick={() => updateStatus("TESTING")}
              >
                Testing
              </button>

              <button
                className="btn btn-outline-success"
                onClick={() => updateStatus("COMPLETED")}
              >
                Completed
              </button>
            </div>

            {/* Actions */}
            <div className="mt-4 d-flex gap-2">
              <button
                className="btn btn-outline-secondary"
                onClick={handleBack}
              >
                Back
              </button>

              <button
                className="btn btn-primary"
                style={{ backgroundColor: "#1A3263", border: "none" }}
                onClick={() =>
                  navigate(`/owner/edit-issue/${id}`, {
                    state: { selectedProject },
                  })
                }
              >
                Edit Issue
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IssueDetail;