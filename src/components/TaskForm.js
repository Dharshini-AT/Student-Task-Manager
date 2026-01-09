import React, { useState } from "react";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !subject.trim()) return;

    onAddTask({ title, subject, dueDate, priority });
    setTitle("");
    setSubject("");
    setDueDate("");
    setPriority("Medium");
  };

  return (
    <div className="card glass-card">
      <div className="card-body">
        <h5 className="card-title mb-3">Add New Task</h5>
        <form onSubmit={handleSubmit} className="vstack gap-3">
          <input
            type="text"
            className="form-control"
            placeholder="Today's Task"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="text"
            className="form-control"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
          <input
            type="date"
            className="form-control"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          <select
            className="form-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <button type="submit" className="btn btn-gradient w-100 text-white">
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;
