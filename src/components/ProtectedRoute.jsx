import React from "react";
import { Navigate, useLocation } from "react-router-dom";

const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};

const getDefaultRouteByRole = (role) => {
  if (role === "PROJECT_OWNER") {
    return "/owner/dashboard";
  }

  if (role === "ASSIGNEE") {
    return "/assignee/dashboard";
  }

  return "/login";
};

const ProtectedRoute = ({ allowedRoles, children }) => {
  const location = useLocation();
  const user = getStoredUser();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={getDefaultRouteByRole(user.role)} replace />;
  }

  return children;
};

export default ProtectedRoute;