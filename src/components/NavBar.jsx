import React from "react";

function NavBar({ taskData = [] }) {
  return (
    <nav className="navbar navbar-dark bg-dark shadow-sm py-3">
      <div className="container d-flex justify-content-between align-items-center">
        <a className="navbar-brand fw-bold fs-4 mb-0" href="#">
          Task<span className="text-primary">Manager</span>
        </a>

        <span className="badge rounded-pill bg-primary fs-6 px-3 py-2">
          Total Tasks: {taskData.length}
        </span>
      </div>
    </nav>
  );
}

export default NavBar;
