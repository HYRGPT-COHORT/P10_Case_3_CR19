import API from "./api";

// Signup (Create User)
export const signup = async (userData) => {
  try {
    const response = await API.post("/api/users", userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || "Signup failed";
  }
};

// Login
export const login = async (loginData) => {
  try {
    const response = await API.post("/api/users/login", loginData);
    return response.data;
  } catch (error) {
    throw error.response?.data || "Invalid credentials";
  }
};

// Get all users
export const getAllUsers = async () => {
  try {
    const response = await API.get("/api/users");
    return response.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch users";
  }
};

// Get user by ID
export const getUserById = async (userId) => {
  try {
    const response = await API.get(`/api/users/${userId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || "User not found";
  }
};

// Get issues assigned to user (by ID)
export const getUserIssues = async (userId) => {
  try {
    const response = await API.get(`/api/users/${userId}/issues`);
    return response.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch user issues";
  }
};

// Get issues by email
export const getUserIssuesByEmail = async (email) => {
  try {
    const response = await API.get(`/api/users/email/${email}/issues`);
    return response.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch issues";
  }
};

// Get projects of user
export const getUserProjects = async (userId) => {
  try {
    const response = await API.get(`/api/users/${userId}/projects`);
    return response.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch projects";
  }
};