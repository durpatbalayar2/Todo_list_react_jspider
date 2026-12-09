import React from "react";

function Stats({ taskData }) {
  // Percentage cal formula: completedTask/Total Task * 100
  let completedTaskFilter = taskData.filter(
    (elem) => elem.isCompleted === true,
  );
  let completedTotalPercentage = Math.trunc(
    (completedTaskFilter.length / taskData.length) * 100 || 0,
  );

  return (
    <footer className="bg-white border-top shadow-md py-2 px-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
        <button className="btn btn-success fw-semibold px-4 py-2">
          Total Tasks: {taskData.length}
        </button>
        <button className="btn btn-dark text-white fw-semibold px-4 py-2">
          Completed Task Percentage: {completedTotalPercentage}%
        </button>
      </div>
    </footer>
  );
}

export default Stats;
