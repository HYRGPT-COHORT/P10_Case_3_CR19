import React, { useEffect, useState } from "react";
import { getAllUsers, getUserProjects } from "../../services/userService";
import { getIssuesByProjectId } from "../../services/issueService";
import { deleteProject, updateProject } from "../../services/projectService";
import { useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import IssueCard from "../../components/IssueCard";
import { toast } from "react-toastify";
import {
  getTodayDateString,
  validateProjectDates,
} from "../../utils/projectDateValidation";

const OWNER_SELECTED_PROJECT_KEY_PREFIX = "ownerSelectedProject";

const getUserId = (user) => String(user?.id ?? user?.userId ?? "");

const enrichProjectIssues = (issues, users, selectedProjectData) => {
  const userMap = new Map(
    users.map((user) => [getUserId(user), user?.name || "Unknown User"])
  );

  return issues.map((issue) => ({
    ...issue,
    assigneeName:
      issue.assigneeName || userMap.get(String(issue.assignee ?? "")) || "Unassigned",
    projectName:
      issue.projectName || selectedProjectData?.projectName || issue.project,
  }));
};

const OwnerDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const today = getTodayDateString();

  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(
    () => String(location.state?.selectedProject || "")
  );
  const [issues, setIssues] = useState([]);
  const [users, setUsers] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [selectedProjectData, setSelectedProjectData] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [projectErrors, setProjectErrors] = useState({});

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;
  const selectedProjectStorageKey = userId
    ? `${OWNER_SELECTED_PROJECT_KEY_PREFIX}:${userId}`
    : null;

  // Fetch projects
  useEffect(() => {
    if (userId) {
      getUserProjects(userId)
        .then((res) => setProjects(res || []))
        .catch(() => setProjects([]))
        .finally(() => setLoadingProjects(false));

      getAllUsers()
        .then((res) => setUsers(res || []))
        .catch(() => setUsers([]));
    }
  }, [userId]);

  // Set selected project details
  useEffect(() => {
    if (location.state?.selectedProject) {
      setSelectedProject(String(location.state.selectedProject));
    }
  }, [location.state]);

  useEffect(() => {
    if (!selectedProjectStorageKey || location.state?.selectedProject) {
      return;
    }

    const savedProjectId = localStorage.getItem(selectedProjectStorageKey);
    if (savedProjectId) {
      setSelectedProject(String(savedProjectId));
    }
  }, [selectedProjectStorageKey, location.state]);

  useEffect(() => {
    if (!selectedProjectStorageKey) {
      return;
    }

    if (selectedProject) {
      localStorage.setItem(selectedProjectStorageKey, String(selectedProject));
      return;
    }

    localStorage.removeItem(selectedProjectStorageKey);
  }, [selectedProject, selectedProjectStorageKey]);

  useEffect(() => {
    if (projects.length === 0) {
      setSelectedProject("");
      setSelectedProjectData(null);
      setIssues([]);
      setEditMode(false);
      return;
    }

    if (!selectedProject && projects.length > 0) {
      setSelectedProject(String(projects[0].projectId));
      return;
    }

    const proj = projects.find((p) => p.projectId == selectedProject);

    if (!proj) {
      setSelectedProject(String(projects[0].projectId));
      return;
    }

    setSelectedProjectData(proj || null);
    setEditMode(false);
  }, [selectedProject, projects]);

  // Fetch issues
  useEffect(() => {
    if (selectedProject && selectedProjectData) {
      getIssuesByProjectId(selectedProject)
        .then((res) =>
          setIssues(enrichProjectIssues(res || [], users, selectedProjectData))
        )
        .catch(() => setIssues([]));
      return;
    }

    setIssues([]);
  }, [selectedProject, users, selectedProjectData]);

  // Search filter
  const filteredIssues = issues.filter((i) =>
    i.summary.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Group issues
  const todo = filteredIssues.filter((i) => i.status === "TO_DO");
  const dev = filteredIssues.filter((i) => i.status === "DEVELOPMENT");
  const test = filteredIssues.filter((i) => i.status === "TESTING");
  const done = filteredIssues.filter((i) => i.status === "COMPLETED");

  const validateProjectForm = (projectData = {}) => {
    const nextErrors = {};

    if (!projectData.projectName?.trim()) {
      nextErrors.projectName = "Project name is required";
    }
    if (!projectData.startDate) {
      nextErrors.startDate = "Start date is required";
    }
    if (!projectData.endDate) {
      nextErrors.endDate = "End date is required";
    }

    setProjectErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  // Update Project
  const handleProjectUpdate = async () => {
    if (!validateProjectForm(selectedProjectData || {})) {
      return;
    }

    const dateValidationMessage = validateProjectDates(selectedProjectData || {});

    if (dateValidationMessage) {
      toast.error(dateValidationMessage);
      return;
    }

    try {
      await updateProject(selectedProjectData.projectId, selectedProjectData);
      toast.success("Project Updated!");
      setProjectErrors({});
      setEditMode(false);
    } catch (err) {
      console.error(err);
      toast.error("Update failed");
    }
  };

  const handleProjectDelete = async () => {
    if (!selectedProjectData?.projectId) {
      return;
    }

    const isConfirmed = window.confirm(
      `Delete project "${selectedProjectData.projectName}"?`
    );

    if (!isConfirmed) {
      return;
    }

    try {
      await deleteProject(selectedProjectData.projectId);

      const remainingProjects = projects.filter(
        (project) => project.projectId !== selectedProjectData.projectId
      );

      setProjects(remainingProjects);
      setIssues([]);
      setEditMode(false);

      if (remainingProjects.length > 0) {
        setSelectedProject(String(remainingProjects[0].projectId));
      } else {
        setSelectedProject("");
        setSelectedProjectData(null);
      }

      toast.success("Project Deleted!");
    } catch (err) {
      console.error(err);
      toast.error(typeof err === "string" ? err : "Delete failed");
    }
  };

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
            Owner Dashboard
          </h2>

          {/* PROJECT SELECT */}
          <div className="mb-4">
            {loadingProjects ? (
              <p>Loading projects...</p>
            ) : projects.length === 0 ? (
              <button
                className="btn"
                style={{ backgroundColor: "#FAB95B" }}
                onClick={() => navigate("/owner/create-project")}
              >
                Create Your First Project
              </button>
            ) : (
              <div className="d-flex gap-2 flex-wrap">
                <select
                  className="form-select w-auto"
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                >
                  <option value="">Select Project</option>
                  {projects.map((p) => (
                    <option key={p.projectId} value={p.projectId}>
                      {p.projectName}
                    </option>
                  ))}
                </select>

                <button
                  className="btn"
                  style={{ backgroundColor: "#547792", color: "#fff" }}
                  onClick={() => navigate("/owner/create-project")}
                >
                  + Project
                </button>

                <button
                  className="btn"
                  style={{ backgroundColor: "#FAB95B" }}
                  disabled={!selectedProject}
                  onClick={() =>
                    navigate("/owner/create-issue", {
                      state: { projectId: selectedProject },
                    })
                  }
                >
                  + Issue
                </button>
              </div>
            )}
          </div>

          {/* PROJECT DETAILS CARD */}
                {selectedProjectData && (
                <div
                  className="card mb-4 shadow-sm"
                  style={{ borderLeft: "5px solid #1A3263" }}
                >
                  <div className="card-body">
                  {!editMode ? (
                    <>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h4 style={{ color: "#1A3263", margin: 0 }}>
                      {selectedProjectData.projectName}
                      </h4>
                      <div className="gap-2 px-2" style={{ fontSize: "0.9rem" }}>
                      <p className="mb-0"><b>Start:</b> {selectedProjectData.startDate}</p>
                      <p className="mb-0"><b>End:</b> {selectedProjectData.endDate}</p>
                      </div>
                    </div>

                    <button
                      className="btn btn-sm"
                      style={{ backgroundColor: "#547792", color: "#fff" }}
                      onClick={() => {
                        setProjectErrors({});
                        setEditMode(true);
                      }}
                    >
                      Edit Project
                    </button>
                    </>
                  ) : (
                    <>
                    <label className="form-label mb-1">Project Name *</label>
                    <input
                      className={`form-control mb-2 ${
                        projectErrors.projectName ? "is-invalid" : ""
                      }`}
                      value={selectedProjectData.projectName}
                      onChange={(e) => {
                        setSelectedProjectData({
                          ...selectedProjectData,
                          projectName: e.target.value,
                        });
                        if (projectErrors.projectName) {
                          setProjectErrors({ ...projectErrors, projectName: "" });
                        }
                      }}
                    />
                    {projectErrors.projectName && (
                      <div className="invalid-feedback d-block mb-2">
                        {projectErrors.projectName}
                      </div>
                    )}

                    <label className="form-label mb-1">Start Date *</label>
                    <input
                      type="date"
                      className={`form-control mb-2 ${
                        projectErrors.startDate ? "is-invalid" : ""
                      }`}
                      min={today}
                      value={selectedProjectData.startDate}
                      onChange={(e) => {
                        setSelectedProjectData({
                          ...selectedProjectData,
                          startDate: e.target.value,
                        });
                        if (projectErrors.startDate) {
                          setProjectErrors({ ...projectErrors, startDate: "" });
                        }
                      }}
                    />
                    {projectErrors.startDate && (
                      <div className="invalid-feedback d-block mb-2">
                        {projectErrors.startDate}
                      </div>
                    )}

                    <label className="form-label mb-1">End Date *</label>
                    <input
                      type="date"
                      className={`form-control mb-2 ${
                        projectErrors.endDate ? "is-invalid" : ""
                      }`}
                      min={selectedProjectData.startDate || today}
                      value={selectedProjectData.endDate}
                      onChange={(e) => {
                        setSelectedProjectData({
                          ...selectedProjectData,
                          endDate: e.target.value,
                        });
                        if (projectErrors.endDate) {
                          setProjectErrors({ ...projectErrors, endDate: "" });
                        }
                      }}
                    />
                    {projectErrors.endDate && (
                      <div className="invalid-feedback d-block mb-2">
                        {projectErrors.endDate}
                      </div>
                    )}

                    <small className="text-muted d-block mb-2">
                      Start date cannot be earlier than today, and end date cannot be earlier than start date.
                    </small>

                    <button
                      className="btn btn-success btn-sm me-2"
                      onClick={handleProjectUpdate}
                    >
                      Save
                    </button>

                    <button
                      className="btn btn-danger btn-sm me-2"
                      onClick={handleProjectDelete}
                    >
                      Delete Project
                    </button>

                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        setProjectErrors({});
                        setEditMode(false);
                      }}
                    >
                      Cancel
                    </button>
                    </>
                  )}
                  </div>
                </div>
                )}

                {/* No Result */}
          {selectedProject && filteredIssues.length === 0 && (
            <p className="text-muted">No matching issues found</p>
          )}

          {/* Board */}
          {selectedProject ? (
            <div className="d-flex gap-3">
              <Column title="To Do" issues={todo} navigate={navigate} selectedProject={selectedProject} />
              <Column title="Development" issues={dev} navigate={navigate} selectedProject={selectedProject} />
              <Column title="Testing" issues={test} navigate={navigate} selectedProject={selectedProject} />
              <Column title="Completed" issues={done} navigate={navigate} selectedProject={selectedProject} />
            </div>
          ) : (
            <p>Select a project to view issues</p>
          )}
        </div>
      </div>
    </div>
  );
};

// using IssueCard
const Column = ({ title, issues, navigate, selectedProject }) => {
  return (
    <div
      className="p-3 rounded shadow-sm"
      style={{
        flex: 1,
        minHeight: "300px",
        backgroundColor: "#FFFFFF",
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
            onClick={() =>
              navigate(`/owner/issue/${issue.id}`, {
                state: { selectedProject },
              })
            }
          />
        ))
      )}
    </div>
  );
};

export default OwnerDashboard;