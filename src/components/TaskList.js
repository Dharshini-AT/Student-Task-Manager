// src/components/TaskList.js
import React from "react";

function TaskList({ tasks, onToggleStatus, onDelete }) {
  if (tasks.length === 0) {
    return (
      <p className="text-light">
        No tasks yet. Add your first task from the left panel.
      </p>
    );
  }

  const getBadgeClass = (priority) => {
    if (priority === "High") return "badge bg-danger";
    if (priority === "Medium") return "badge bg-warning text-dark";
    return "badge bg-success";
  };

  return (
    <div className="card glass-card">
      <div className="card-body">
        <h5 className="card-title mb-3">Tasks</h5>
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle mb-0">
            <thead
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgba(56,189,248,0.3), rgba(129,140,248,0.6))",
              }}
            >
              <tr>
                <th>Title</th>
                <th>Subject</th>
                <th>Due</th>
                <th>Priority</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id}>
                  <td>
                    {task.completed ? (
                      <s className="text-muted">{task.title}</s>
                    ) : (
                      task.title
                    )}
                  </td>
                  <td>{task.subject}</td>
                  <td>{task.dueDate || "-"}</td>
                  <td>
                    <span className={getBadgeClass(task.priority)}>
                      {task.priority}
                    </span>
                  </td>
                  <td>
                    {task.completed ? (
                      <span className="badge bg-success">Done</span>
                    ) : (
                      <span className="badge bg-secondary">Pending</span>
                    )}
                  </td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-outline-info me-2"
                      onClick={() => onToggleStatus(task.id)}
                    >
                      {task.completed ? "Mark Pending" : "Mark Done"}
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onDelete(task.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default TaskList;
