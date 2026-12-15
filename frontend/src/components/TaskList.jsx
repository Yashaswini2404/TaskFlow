import React from "react";

function TaskList({ tasks, deleteTask, completeTask }) {
  return (
    <section className="tasks">
      <h2>My Tasks</h2>
      {tasks.map(task => (
        <div className="task" key={task._id}>
          <div>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <span>{task.completed ? "Completed" : "Pending"}</span>
          </div>
          <div className="actions">
            <button onClick={() => completeTask(task)}>
              {task.completed ? "Undo" : "Complete"}
            </button>
            <button className="delete" onClick={() => deleteTask(task._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}

export default TaskList;