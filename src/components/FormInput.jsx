import React, { useEffect, useState } from "react";

function FormInput({ onAddTask, oneEditTask }) {
  const [inputVal, setInputVal] = useState({
    title: "",
    description: "",
    priority: "",
  });

  useEffect(() => {
    if (oneEditTask?.id) {
      let { title = "", description = "", priority = "" } = oneEditTask;

      setInputVal({
        title: title,
        description: description,
        priority: priority.toLowerCase(),
      });
    }
  }, [oneEditTask]);

  function handleInputVal(e) {
    let { name, value } = e.target;
    setInputVal({ ...inputVal, [name]: value });
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    onAddTask(inputVal);
    setInputVal({
      title: "",
      description: "",
      priority: "",
    });
  }

  return (
    <div
      className={
        oneEditTask?.id
          ? "card border-0 border-top border-warning border-4 shadow-sm"
          : "card border-0 border-top border-primary border-4 shadow-sm"
      }
    >
      <div
        className={
          oneEditTask?.id
            ? "card-header bg-warning bg-opacity-10 border-0 py-3"
            : "card-header bg-light border-0 py-3"
        }
      >
        <h5
          className={
            oneEditTask?.id
              ? "card-title mb-0 fw-bold text-dark text-center"
              : "card-title mb-0 fw-bold text-primary text-center"
          }
        >
          {oneEditTask?.id ? "Edit Task" : "Create New Task"}
        </h5>
      </div>

      <div className="card-body p-4">
        <form onSubmit={handleFormSubmit} className="d-flex flex-column gap-3">
          <div>
            <label className="form-label small fw-semibold text-muted mb-1">
              Task Title
            </label>
            <input
              name="title"
              value={inputVal.title}
              onChange={handleInputVal}
              className="form-control"
              type="text"
              placeholder="Enter a task title"
              required
            />
          </div>

          <div>
            <label className="form-label small fw-semibold text-muted mb-1">
              Description
            </label>
            <input
              name="description"
              value={inputVal.description}
              onChange={handleInputVal}
              className="form-control"
              type="text"
              placeholder="Enter a task description"
              required
            />
          </div>

          <div>
            <label className="form-label small fw-semibold text-muted mb-1">
              Priority Level
            </label>
            <select
              name="priority"
              value={inputVal.priority}
              onChange={handleInputVal}
              className="form-select"
              required
            >
              <option value="" disabled>
                Select Priority:
              </option>
              <option value="low">Low</option>
              <option value="high">High</option>
            </select>
          </div>

          <button
            className={
              oneEditTask?.id
                ? "btn btn-warning fw-semibold py-2 mt-1"
                : "btn btn-primary fw-semibold py-2 mt-1"
            }
          >
            {oneEditTask?.id ? "Update Task" : "Add Task"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default FormInput;
