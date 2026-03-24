import React, { useEffect, useState } from "react";
import { getIssueById, updateIssue } from "../../services/issueService";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { toast } from "react-toastify";

const AssigneeUpdateStatus = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [issue, setIssue] = useState(null);

  useEffect(() => {
    getIssueById(id)
      .then((res) => setIssue(res))
      .catch((err) => console.error(err));
  }, [id]);

  const handleUpdate = async () => {
    try {
      await updateIssue(id, issue);
      toast.success("Status Updated!");
      navigate("/assignee/dashboard");
    } catch (err) {
      console.error(err);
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
            className="card shadow-sm p-4"
            style={{ maxWidth: "600px", margin: "auto" }}
          >
            <h3 className="mb-3" style={{ color: "#1A3263" }}>
              Update Issue Status
            </h3>

            <p><b>Summary:</b> {issue.summary}</p>
            <p><b>Description:</b> {issue.description}</p>
            <p><b>Priority:</b> {issue.priority}</p>

            <div className="mt-3">
              <label className="form-label fw-semibold">Status</label>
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

            <button
              className="btn mt-4 text-white"
              style={{ backgroundColor: "#1A3263" }}
              onClick={handleUpdate}
            >
              Update Status
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssigneeUpdateStatus;