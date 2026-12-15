import React from "react";

function TaskForm({ title, setTitle, description, setDescription, addTask }) {
  return (
    <form className="task-form" onSubmit={addTask}>
      <h2>Add New Task</h2>
      <input
        placeholder="Task title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Task description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <button type="submit">+ Add Task</button>
    </form>
  );
}

export default TaskForm;