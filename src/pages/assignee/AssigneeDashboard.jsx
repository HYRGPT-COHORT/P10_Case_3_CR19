import React, { useEffect, useState } from "react";
import { getIssuesByAssigneeId } from "../../services/issueService";
import { getAllUsers } from "../../services/userService";
import { getAllProjects } from "../../services/projectService";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

import IssueCard from "../../components/IssueCard";

const getUserId = (user) => String(user?.id ?? user?.userId ?? "");
const getProjectId = (project) => String(project?.projectId ?? project?.id ?? "");

const enrichIssues = (issues, users, projects) => {
  const userMap = new Map(
    users.map((user) => [getUserId(user), user?.name || "Unknown User"])
  );
  const projectMap = new Map(
    projects.map((project) => [
      getProjectId(project),
      project?.projectName || project?.name || "Unknown Project",
    ])
  );

  return issues.map((issue) => ({
    ...issue,
    assigneeName:
      issue.assigneeName || userMap.get(String(issue.assignee ?? "")) || "Unassigned",
    projectName:
      issue.projectName || projectMap.get(String(issue.project ?? "")) || "Unknown Project",
  }));
};

const AssigneeDashboard = () => {
  const navigate = useNavigate();

  const [issues, setIssues] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const assigneeId = user?.id;

  useEffect(() => {
    if (assigneeId) {
      Promise.all([
        getIssuesByAssigneeId(assigneeId),
        getAllUsers(),
        getAllProjects(),
      ])
        .then(([issuesRes, usersRes, projectsRes]) =>
          setIssues(
            enrichIssues(issuesRes || [], usersRes || [], projectsRes || [])
          )
        )
        .catch((err) => console.error(err));
    }
  }, [assigneeId]);

  //  Search filter
  const filteredIssues = issues.filter((i) =>
    i.summary.toLowerCase().includes(searchTerm.toLowerCase())
  );

  //  Grouping
  const todo = filteredIssues.filter((i) => i.status === "TO_DO");
  const dev = filteredIssues.filter((i) => i.status === "DEVELOPMENT");
  const test = filteredIssues.filter((i) => i.status === "TESTING");
  const done = filteredIssues.filter((i) => i.status === "COMPLETED");

  return (
    <div className="d-flex app-sidebar-layout">
      <Sidebar />

      <div className="flex-grow-1 app-sidebar-content">
        <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <div
          className="p-4 app-main-section"
          style={{ backgroundColor: "#E8E2DB", minHeight: "100vh" }}
        >
          <h2 style={{ color: "#1A3263", fontWeight: "600" }}>
            Assignee Dashboard
          </h2>

          {filteredIssues.length === 0 && (
            <p className="text-muted">No matching issues found</p>
          )}

          <div className="d-flex gap-3 mt-3">
            <Column title="To Do" issues={todo} navigate={navigate} />
            <Column title="Development" issues={dev} navigate={navigate} />
            <Column title="Testing" issues={test} navigate={navigate} />
            <Column title="Completed" issues={done} navigate={navigate} />
          </div>
        </div>
      </div>
    </div>
  );
};

// Column Component
const Column = ({ title, issues, navigate }) => {
  return (
    <div
      className="p-3 rounded shadow-sm"
      style={{
        flex: 1,
        minHeight: "300px",
        backgroundColor: "#F5F5F5",
        borderTop: "4px solid #547792",
      }}
    >
      <h5 className="text-center mb-3" style={{ color: "#1A3263" }}>
        {title}
      </h5>

      {issues.length === 0 ? (
        <p className="text-center text-muted">No issues</p>
      ) : (
        issues.map((issue) => (
          <IssueCard
            key={issue.id}
            issue={issue}
            onClick={() => navigate(`/assignee/issue/${issue.id}`)}
          />
        ))
      )}
    </div>
  );
};

export default AssigneeDashboard;