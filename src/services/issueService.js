import API from "./api";

const toOptionalNumber = (value) => {
    if (value === null || value === undefined || value === "") {
        return undefined;
    }

    const parsedValue = Number(value);
    return Number.isFinite(parsedValue) ? parsedValue : undefined;
};

const normalizeOptionalText = (value) => {
    if (value === null || value === undefined) {
        return null;
    }

    const trimmedValue = String(value).trim();
    return trimmedValue ? trimmedValue : null;
};

const buildIssuePayload = (issueData = {}) => {
    const payload = {
        project: toOptionalNumber(issueData.project ?? issueData.projectId),
        assignee: toOptionalNumber(issueData.assignee ?? issueData.assigneeId),
        createdBy: toOptionalNumber(issueData.createdBy ?? issueData.createdById),
        summary: issueData.summary?.trim() ?? "",
        description: issueData.description?.trim() ?? "",
        status: issueData.status,
        priority: issueData.priority,
        type: issueData.type,
        sprint: normalizeOptionalText(issueData.sprint),
        storyPoint: toOptionalNumber(issueData.storyPoint) ?? 0,
        tags: normalizeOptionalText(issueData.tags),
    };

    return Object.fromEntries(
        Object.entries(payload).filter(([, value]) => value !== undefined)
    );
};

// Get issue by ID
export const getIssueById = async (issueId) =>{
    try{
        const response = await API.get(`/api/issues/${issueId}`);   
        return response.data;
    }catch(error){
        throw error.response?.data || "Issue not found";
    }
}

// Create new issue
export const createIssue = async (issueData) =>{
    try{
        const response = await API.post("/api/issues", buildIssuePayload(issueData));
        return response.data;
    }catch(error){
        throw error.response?.data || "Failed to create issue";
    }
}

// Update details of a specific issue by issue ID.
export const updateIssue = async (issueId, issueData) =>{
    try{
        const response = await API.put(`/api/issues/${issueId}`, buildIssuePayload(issueData));
        return response.data;
    }catch(error){
        throw error.response?.data || "Failed to update issue";
    }   
}

// get issues by project ID
export const getIssuesByProjectId = async (projectId) =>{
    try{
        const response = await API.get(`/api/issues/project/${projectId}`);
        return response.data;
    }catch(error){
        throw error.response?.data || "Failed to fetch issues for project";
    }
}

// get issues by owner ID
export const getIssuesByOwnerId = async (ownerId) =>{
    try{
        const response = await API.get(`/api/issues/owner/${ownerId}`);
        return response.data;
    }catch(error){
        throw error.response?.data || "Failed to fetch issues for owner";
    }
}

// get issues by assignee ID
export const getIssuesByAssigneeId = async (assigneeId) =>{
    try{
        const response = await API.get(`/api/issues/assignee/${assigneeId}`);
        return response.data;
    }catch(error){
        throw error.response?.data || "Failed to fetch issues for assignee";
    }
}

// get all issues
export const getAllIssues = async () =>{
    try{
        const response = await API.get("/api/issues");
        return response.data;
    }catch(error){
        throw error.response?.data || "Failed to fetch issues";
    }
}