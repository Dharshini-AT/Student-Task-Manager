import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css"; 

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [subjectFilter, setSubjectFilter] = useState("");

  const addTask = (task) => {
    setTasks((prev) => [...prev, { ...task, id: Date.now(), completed: false }]);
  };

  const toggleTaskStatus = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    const byStatus =
      statusFilter === "ALL"
        ? true
        : statusFilter === "DONE"
        ? task.completed
        : !task.completed;
    const bySubject = subjectFilter
      ? task.subject.toLowerCase().includes(subjectFilter.toLowerCase())
      : true;
    return byStatus && bySubject;
  });

  return (
    <div className="app-bg">
      <nav
        className="navbar navbar-expand-lg navbar-dark"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(56,189,248,0.9), rgba(37,99,235,0.95))",
        }}
      >
        <div className="container">
          <span className="navbar-brand fw-semibold">
            Student Task Manager
          </span>
        </div>
      </nav>

      <main className="container py-5">
        <div className="row g-4">
          <div className="col-12 col-lg-4 fade-in-up">
            <TaskForm onAddTask={addTask} />
          </div>
          <div className="col-12 col-lg-8 fade-in-up">
            <div className="d-flex flex-column flex-md-row gap-2 mb-3">
              <select
                className="form-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="ALL">All</option>
                <option value="PENDING">Pending</option>
                <option value="DONE">Completed</option>
              </select>
              <input
                type="text"
                className="form-control"
                placeholder="Filter by subject"
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
              />
            </div>
            <TaskList
              tasks={filteredTasks}
              onToggleStatus={toggleTaskStatus}
              onDelete={deleteTask}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
