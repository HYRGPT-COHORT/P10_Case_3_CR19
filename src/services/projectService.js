import API from "./api";

const getErrorMessage = (error, fallbackMessage) => {
    const status = error?.response?.status;
    const payload = error?.response?.data;

    const rawMessage =
        typeof payload === "string"
            ? payload
            : payload?.message || payload?.error || payload?.detail;

    const normalizedMessage = String(rawMessage || "").toLowerCase();
    if (
        status === 409 ||
        normalizedMessage.includes("already exists") ||
        normalizedMessage.includes("already exist") ||
        normalizedMessage.includes("duplicate")
    ) {
        return "Project already exists";
    }

    return rawMessage || fallbackMessage;
};

// Create project
export const createProject = async (projectData) =>{
    try{
        const response = await API.post("/api/projects", projectData);
        return response.data;
    }catch(error){
        throw getErrorMessage(error, "Failed to create project");
    }
}

// Get all projects
export const getAllProjects = async () =>{
    try{
        const response = await API.get("/api/projects");
        return response.data;
    }catch(error){
        throw error.response?.data || "Failed to fetch projects";
    }
}

// Get project by ID
export const getProjectById = async (projectId) =>{
    try{
        const response = await API.get(`/api/projects/${projectId}`);
        return response.data;
    }catch(error){
        throw error.response?.data || "Project not found";
    }  
}

// delete project by ID
export const deleteProject = async (projectId) =>{
    try{
        const response = await API.delete(`/api/projects/${projectId}`);
        return response.data;
    }catch(error){
        throw error.response?.data || "Failed to delete project";
    }  
}

// Update details of a specific project by project ID.	
export const updateProject = async (projectId, projectData) =>{
    try{
        const response = await API.put(`/api/projects/${projectId}`, projectData);
        return response.data;
    }catch(error){
        throw error.response?.data || "Failed to update project";
    }
}

// Retrieve issues within a specific project by project ID. – Inter service communication
export const getProjectIssuesById = async (projectId) =>{
    try{
        const response = await API.get(`/api/projects/${projectId}/issues`);
        return response.data;
    }catch(error){
        throw error.response?.data || "Failed to fetch issues for project";
    }
}

// Retrieve issues within a specific project by project name. – Inter service communication
export const getProjectIssuesByName = async (projectName) =>{
    try{
        const response = await API.get(`/api/projects/projectName/${projectName}/issues`);
        return response.data;
    }catch(error){
        throw error.response?.data || "Failed to fetch issues for project";
    }
}

// Retrieve projects owned by a specific user by owner ID.
export const getProjectsByOwnerId = async (ownerId) =>{
    try{
        const response = await API.get(`/api/projects/owner/${ownerId}`);
        return response.data;
    }catch(error){
        throw error.response?.data || "Failed to fetch projects for owner";
    }   
}