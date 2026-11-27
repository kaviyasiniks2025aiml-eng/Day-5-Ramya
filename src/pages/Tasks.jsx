import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

function Tasks({ tasks, setTasks }) {
  const [newTask, setNewTask] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axiosInstance
      .get("/todos?_limit=5")
      .then((response) => {
        setTasks(response.data);
        setError("");
      })
      .catch(() => {
        setError("Unable to load tasks. Please try again.");
      })
      .finally(() => setLoading(false));
  }, [setTasks]);

  const addTask = () => {
    if (!newTask.trim()) return;

    const task = {
      id: Date.now(),
      title: newTask,
      completed: false,
    };

    setTasks((previous) => [...previous, task]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  };

  if (loading) return <h2>Loading tasks...</h2>;

  return (
    <div className="page">
      <h1>My Tasks</h1>
      <p className="subtitle">
        Organize your work and stay productive.
      </p>

      <div className="add-task">
        <input
          type="text"
          placeholder="Enter your new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />

        <button onClick={addTask}>+ Add Task</button>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="task-list">
        {tasks.map((task) => (
          <div className="task-card" key={task.id}>
            <label className="task-label">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />

              <span
                className={
                  task.completed ? "completed" : ""
                }
              >
                {task.title}
              </span>
            </label>

            <button
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
            >
              Delete
            </button>
          </div>
        ))}

        {tasks.length === 0 && (
          <p>No tasks available. Add your first task!</p>
        )}
      </div>
    </div>
  );
}

export default Tasks;
