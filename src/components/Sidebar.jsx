import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProjectsByOwnerId } from "../services/projectService";
import {
  getIssuesByOwnerId,
  getIssuesByAssigneeId,
} from "../services/issueService";

const DEFAULT_PROFILE_IMAGE = "https://picsum.photos/300/300";

const Sidebar = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.userId || user?.user_id || user?.id;
  const role = user?.role;

  const [projectCount, setProjectCount] = useState(0);
  const [issueCount, setIssueCount] = useState(0);

  useEffect(() => {
    if (!userId) return;

    if (role === "PROJECT_OWNER") {
      getProjectsByOwnerId(userId)
        .then((res) => setProjectCount(res.length || 0))
        .catch(() => setProjectCount(0));

      getIssuesByOwnerId(userId)
        .then((res) => setIssueCount(res.length || 0))
        .catch(() => setIssueCount(0));
    } else {
      getIssuesByAssigneeId(userId)
        .then((res) => setIssueCount(res.length || 0))
        .catch(() => setIssueCount(0));
    }
  }, [userId, role]);

  const handleLogout = () => {
    localStorage.removeItem("user");

    const ownerSelectionPrefix = "ownerSelectedProject";
    const keysToClear = [];

    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (key && key.startsWith(ownerSelectionPrefix)) {
        keysToClear.push(key);
      }
    }

    keysToClear.forEach((key) => localStorage.removeItem(key));

    navigate("/");
  };

  return (
    <div
      className="d-flex flex-column text-white app-sidebar"
      style={{
        width: "260px",
        backgroundColor: "#13213a",
        overflowY: "auto",
      }}
    >
      {/* Profile */}
      <div className="text-center p-3 border-bottom">
        <img
          src={user?.profile || DEFAULT_PROFILE_IMAGE}
          alt="profile"
          className="rounded-circle mb-2 border bg-white border-3"
          style={{ width: "90px", height: "90px", objectFit: "cover" }}
        />
        <h6 className="mb-0">{user?.name}</h6>
        <small className="text-light opacity-75">
          {role === "PROJECT_OWNER" ? "Project Owner" : "Assignee"}
        </small>
      </div>

      {/* Stats */}
      <div className="p-3 border-bottom">
        {role === "PROJECT_OWNER" ? (
          <>
            <p className="mb-1">Projects: <b>{projectCount}</b></p>
            <p className="mb-0">Issues: <b>{issueCount}</b></p>
          </>
        ) : (
          <p className="mb-0">Assigned Issues: <b>{issueCount}</b></p>
        )}
      </div>

      {/* Navigation */}
      <div className="p-3 d-grid gap-2">
        <button
          className="btn"
          style={{ backgroundColor: "#547792", color: "#fff" }}
          onClick={() =>
            navigate(
              role === "PROJECT_OWNER"
                ? "/owner/dashboard"
                : "/assignee/dashboard"
            )
          }
        >
          Dashboard
        </button>

        {/* {role === "PROJECT_OWNER" && (
          <>
            <button
              className="btn"
              style={{ backgroundColor: "#FAB95B", color: "#000" }}
              onClick={() => navigate("/owner/create-project")}
            >
              + Create Project
            </button>

            <button
              className="btn"
              style={{ backgroundColor: "#FAB95B", color: "#000" }}
              onClick={() => navigate("/owner/create-issue")}
            >
              + Create Issue
            </button>
          </>
        )} */}
      </div>

      {/* Logout */}
      <div className="mt-auto p-3">
        <button
          className="btn w-100 border rounded "
          style={{ backgroundColor: "rgb(255, 179, 179)", color: "#1A3263" }}
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;