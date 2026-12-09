import React from "react";

function Dashboard({ taskData = [] }) {
  const completedCount = taskData.filter((elem) => elem.isCompleted).length;
  const pendingCount = taskData.filter((elem) => !elem.isCompleted).length;

  return (
    <div className="row g-3">
      <div className="col-12 col-md-4">
        <div className="card text-center border-0 border-top border-primary border-4 shadow-sm h-100">
          <div className="card-body py-4">
            <h6 className="text-uppercase text-muted fw-bold mb-2">
              Total Tasks
            </h6>
            <p className="display-5 fw-bold text-primary mb-0">
              {taskData.length}
            </p>
          </div>
        </div>
      </div>

      <div className="col-12 col-md-4">
        <div className="card text-center border-0 border-top border-success border-4 shadow-sm h-100">
          <div className="card-body py-4">
            <h6 className="text-uppercase text-muted fw-bold mb-2">
              Completed
            </h6>
            <p className="display-5 fw-bold text-success mb-0">
              {completedCount}
            </p>
          </div>
        </div>
      </div>

      <div className="col-12 col-md-4">
        <div className="card text-center border-0 border-top border-danger border-4 shadow-sm h-100">
          <div className="card-body py-4">
            <h6 className="text-uppercase text-muted fw-bold mb-2">
              Not Completed
            </h6>
            <p className="display-5 fw-bold text-danger mb-0">
              {pendingCount}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
