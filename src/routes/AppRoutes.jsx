import { Navigate, Route, Routes } from "react-router-dom";

import Home from "../pages/Home";
import Signup from "../pages/auth/Signup";
import Login from "../pages/auth/Login";

import OwnerDashboard from "../pages/owner/OwnerDashboard";
import CreateProject from "../pages/owner/CreateProject";
import CreateIssue from "../pages/owner/CreateIssue";
import IssueDetail from "../pages/owner/IssueDetail";
import EditIssue from "../pages/owner/EditIssue";

import AssigneeDashboard from "../pages/assignee/AssigneeDashboard";
import AssigneeUpdateStatus from "../pages/assignee/AssigneeUpdateStatus";

import ProtectedRoute from "../components/ProtectedRoute";

const protect = (allowedRoles, element) => (
  <ProtectedRoute allowedRoles={allowedRoles}>{element}</ProtectedRoute>
);

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />

      <Route
        path="/owner/dashboard"
        element={protect(["PROJECT_OWNER"], <OwnerDashboard />)}
      />
      <Route
        path="/owner/create-project"
        element={protect(["PROJECT_OWNER"], <CreateProject />)}
      />
      <Route
        path="/owner/create-issue"
        element={protect(["PROJECT_OWNER"], <CreateIssue />)}
      />
      <Route
        path="/owner/issue/:id"
        element={protect(["PROJECT_OWNER"], <IssueDetail />)}
      />
      <Route
        path="/owner/edit-issue/:id"
        element={protect(["PROJECT_OWNER"], <EditIssue />)}
      />

      <Route
        path="/assignee/dashboard"
        element={protect(["ASSIGNEE"], <AssigneeDashboard />)}
      />
      <Route
        path="/assignee/issue/:id"
        element={protect(["ASSIGNEE"], <AssigneeUpdateStatus />)}
      />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
