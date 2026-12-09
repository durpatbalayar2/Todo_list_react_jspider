import React from "react";

function DisplayTask({ data, handleDelete, handleEdit, handleStatus }) {
  return (
    <div className="col-12 col-md-6">
      <div
        className={
          data.isCompleted
            ? "card h-100 border-0 border-top border-success border-4 shadow-sm"
            : "card h-100 border-0 border-top border-secondary border-4 shadow-sm"
        }
      >
        <div
          className={
            data.isCompleted
              ? "card-header bg-success bg-opacity-10 border-0 py-3"
              : "card-header bg-light border-0 py-3"
          }
        >
          <h5
            className={
              data.isCompleted
                ? "card-title mb-0 fw-bold text-success text-decoration-line-through"
                : "card-title mb-0 fw-bold text-dark"
            }
          >
            {data.title}
          </h5>
        </div>

        <div className="card-body d-flex flex-column justify-content-between">
          <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="form-check d-flex align-items-center gap-2 mb-0">
                <input
                  checked={data.isCompleted}
                  onChange={() => handleStatus(data.id)}
                  className="form-check-input mt-0"
                  type="checkbox"
                  id={data.id}
                />

                <label
                  className="form-check-label small fw-semibold"
                  htmlFor={data.id}
                >
                  Status:
                  <span
                    className={
                      data.isCompleted
                        ? "text-success ms-1"
                        : "text-danger ms-1"
                    }
                  >
                    {data.isCompleted ? "Completed" : "Not completed"}
                  </span>
                </label>
              </div>

              <span
                className={
                  data.priority?.toLowerCase() === "high"
                    ? "badge rounded-pill bg-danger bg-opacity-10 text-danger border border-danger px-3 py-2 text-capitalize"
                    : "badge rounded-pill bg-warning bg-opacity-10 text-dark border border-warning px-3 py-2 text-capitalize"
                }
              >
                {data.priority} Priority
              </span>
            </div>

            <p className="card-text text-secondary mb-3">
              <span className="fw-semibold text-dark me-1">Description:</span>
              {data.description}
            </p>
          </div>

          <div>
            <div className="d-flex justify-content-between bg-light rounded p-2 mb-3 small">
              <div>
                <span className="text-muted d-block">Created on</span>
                <span className="text-success fw-bold">
                  {data.creationDate}
                </span>
              </div>
              <div className="text-end">
                <span className="text-muted d-block">Due Date</span>
                <span className="text-danger fw-bold">{data.dueDate}</span>
              </div>
            </div>

            <div className="d-flex gap-2">
              <button
                onClick={() => handleEdit(data.id)}
                className="btn btn-sm btn-outline-primary w-50 fw-semibold"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(data.id)}
                className="btn btn-sm btn-outline-danger w-50 fw-semibold"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DisplayTask;
