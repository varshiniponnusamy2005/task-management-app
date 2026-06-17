import { useEffect, useState } from "react";
function Dashboard() {
  const [title, setTitle] = useState("");
const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");

  return savedTasks ? JSON.parse(savedTasks) : [];
});
useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);
  const handleAddTask = () => {
    if (title.trim() === "") {
      alert("Please enter a task");
      return;
    }

    const newTask = {
      title: title,
      status: "Pending",
    };

    setTasks([...tasks, newTask]);
    setTitle("");
  };
  const handleDeleteTask = (indexToDelete) => {
  const updatedTasks = tasks.filter(
    (_, index) => index !== indexToDelete
  );

  setTasks(updatedTasks);
};
const handleCompleteTask = (indexToComplete) => {
  const updatedTasks = [...tasks];

  updatedTasks[indexToComplete].status = "Completed";

  setTasks(updatedTasks);
};
const handleEditTask = (indexToEdit) => {
  const updatedTitle = prompt(
    "Edit Task",
    tasks[indexToEdit].title
  );

  if (updatedTitle && updatedTitle.trim() !== "") {
    const updatedTasks = [...tasks];

    updatedTasks[indexToEdit].title = updatedTitle;

    setTasks(updatedTasks);
  }
};

  return (
    <div className="container mt-5">
      <h2>Task Dashboard</h2>
      <button
  className="btn btn-secondary mb-3"
  onClick={() => {
    localStorage.removeItem("user");
    window.location.href = "/";
  }}
>
  Logout
</button>

      <div className="card p-3 mt-3">
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Enter Task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          className="btn btn-primary"
          onClick={handleAddTask}
        >
          Add Task
        </button>
      </div>

      <div className="mt-4">
        <h4>My Tasks</h4>

        {tasks.map((task, index) => (
          <div
            key={index}
            className="card p-3 mt-2"
          >
            <strong>{task.title}</strong>
            <p>Status: {task.status}</p>
            <button
  className="btn btn-danger"
  onClick={() => handleDeleteTask(index)}
>
  Delete
</button>
<button
  className="btn btn-success mt-2"
  onClick={() => handleCompleteTask(index)}
>
  Complete
</button>
<button
  className="btn btn-warning mt-2"
  onClick={() => handleEditTask(index)}
>
  Edit
</button>
          </div>
          
        ))}
      </div>
    </div>
  );
}

export default Dashboard;