import React from "react";

const IssueCard = ({ issue, onClick }) => {
  const assigneeLabel = issue.assigneeName || issue.assignee;
  const projectLabel = issue.projectName || issue.project;

  return (
    <div
      className="card mb-2 p-3 border-0 shadow-sm"
      style={{
        cursor: "pointer",
        borderLeft: "5px solid #547792",
        transition: "0.2s",
        backgroundColor: "#e7e7e739",
      }}
      onClick={onClick}
    >
      {/* Summary */}
      <h6 style={{ color: "#1A3263", fontWeight: "600" }}>
        {issue.summary}
      </h6>

      {/* Description */}
      <p
        className="text-muted mb-2"
        style={{
          fontSize: "0.85rem",
          maxHeight: "40px",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {issue.description}
      </p>

      <div className="mb-2">
        {projectLabel && (
          <small className="d-block text-muted">
            <strong>Project:</strong> {projectLabel}
          </small>
        )}

        {assigneeLabel && (
          <small className="d-block text-muted">
            <strong>Assignee:</strong> {assigneeLabel}
          </small>
        )}
      </div>

      {/* Footer */}
      <div className="d-flex justify-content-between align-items-center ">
        {/* Priority */}
        <span
          className={`badge ${
            issue.priority === "HIGH" ? "bg-danger" : 
            issue.priority === "MEDIUM" ? "bg-warning text-dark" : "bg-success"
          }`}
        >
          {issue.priority}
        </span>
      </div>
    </div>
  );
};

export default IssueCard;