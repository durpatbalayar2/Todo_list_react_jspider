import React, { useState } from "react";
import Dashboard from "./Dashboard";
import NavBar from "./NavBar";
import FormInput from "./FormInput";
import DisplayTask from "./DisplayTask";
import Stats from "./Stats";

function TaskManagement() {
  const todos = [
    {
      id: 1,
      title: "Complete React Hooks",
      description: "Revise useState, useEffect and useContext.",
      isCompleted: false,
      priority: "High",
      creationDate: "2026-12-01",
      dueDate: "2026-12-10",
    },
    {
      id: 2,
      title: "Build Todo Application",
      description: "Create a responsive Todo application using React.",
      isCompleted: true,
      priority: "High",
      creationDate: "2026-12-02",
      dueDate: "2026-12-12",
    },
    {
      id: 3,
      title: "Learn Node.js",
      description: "Understand modules and file system.",
      isCompleted: false,
      priority: "Low",
      creationDate: "2026-12-03",
      dueDate: "2026-12-15",
    },
    {
      id: 4,
      title: "Practice JavaScript",
      description: "Solve JavaScript coding problems.",
      isCompleted: true,
      priority: "High",
      creationDate: "2026-12-01",
      dueDate: "2026-12-05",
    },
    {
      id: 5,
      title: "Create Portfolio Website",
      description: "Build a personal portfolio website.",
      isCompleted: false,
      priority: "Low",
      creationDate: "2026-12-04",
      dueDate: "2026-12-20",
    },
  ];

  const [taskData, setTaskData] = useState(
    JSON.parse(localStorage.getItem("taskData")) || todos,
  );
  const [editTask, setEditTask] = useState(null);

  function handleAddTask(task) {
    if (editTask) {
      setTaskData((prev) =>
        prev.map((elem) =>
          elem.id === editTask.id
            ? {
                ...elem,
                title: task.title,
                description: task.description,
                priority: task.priority,
              }
            : elem,
        ),
      );
      setEditTask(null);
    } else {
      let dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 7);

      let newObj = {
        id: Date.now(),
        title: task.title,
        description: task.description,
        isCompleted: false,
        priority: task.priority,
        creationDate: new Date().toLocaleDateString("sv-SE"),
        dueDate: dueDate.toLocaleDateString("sv-SE"),
      };

      let arr = [...taskData, newObj];

      localStorage.setItem("taskData", JSON.stringify(arr));
      setTaskData(arr);
    }
  }

  function handleDelete(id) {
    let res = taskData.filter((elem) => elem.id !== id);
    setTaskData(res);
    localStorage.setItem("taskData",JSON.stringify(res))
  }

  function handleEdit(id) {
    let res = taskData.find((elem) => elem.id === id);
    setEditTask(res);
    localStorage.setItem("taskData",JSON.stringify(res))

  }

  function handleStatus(id) {
    setTaskData((prev) =>
      prev.map((elem) =>
        elem.id === id ? { ...elem, isCompleted: !elem.isCompleted } : elem,
      ),
    );
  }

  return (
    <div className="bg-light vh-100 d-flex flex-column overflow-hidden">
      <NavBar taskData={taskData} />

      <div className="container-fluid flex-grow-1 overflow-hidden py-3">
        <div className="row h-100 g-4">
          <div className="col-12 col-lg-4 h-100 overflow-auto">
            <FormInput onAddTask={handleAddTask} oneEditTask={editTask} />
          </div>

          <div className="col-12 col-lg-8 h-100 d-flex flex-column overflow-hidden">
            <Dashboard taskData={taskData} />

            <div className="d-flex justify-content-between align-items-center mt-3 mb-2">
              <h4 className="fw-bold text-dark mb-0">Your Tasks</h4>
              <span className="text-muted small">
                Showing {taskData.length}{" "}
                {taskData.length === 1 ? "task" : "tasks"}
              </span>
            </div>

            <div className="flex-grow-1 overflow-auto pe-2 pb-2">
              {taskData.length === 0 ? (
                <div className="card border-0 shadow-sm text-center py-5 mt-2">
                  <div className="card-body">
                    <h5 className="text-muted fw-bold">No tasks yet</h5>
                    <p className="text-secondary mb-0">
                      Use the form on the left to add your first task!
                    </p>
                  </div>
                </div>
              ) : (
                <div className="row g-3">
                  {taskData.map((elem) => (
                    <DisplayTask
                      key={elem.id}
                      data={elem}
                      handleDelete={handleDelete}
                      handleEdit={handleEdit}
                      handleStatus={handleStatus}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Stats taskData={taskData} />
    </div>
  );
}

export default TaskManagement;
