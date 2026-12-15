import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setTasks(Array.isArray(res.data) ? res.data : res.data.tasks || []);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await axios.post(API, { title, description });
      setTitle("");
      setDescription("");
      fetchTasks();
    } catch (error) {
      alert("Unable to add task. Check backend API.");
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      fetchTasks();
    } catch (error) {
      alert("Unable to delete task.");
    }
  };

  const completeTask = async (task) => {
    try {
      await axios.put(`${API}/${task._id}`, {
        ...task,
        completed: !task.completed
      });
      fetchTasks();
    } catch (error) {
      alert("Unable to update task.");
    }
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>TaskFlow</h2>
        <p>Dashboard</p>
        <p>My Tasks</p>
        <p>Completed</p>
      </aside>

      <main className="main">
        <header>
          <h1>My Dashboard</h1>
          <p>Organize your work and stay productive.</p>
        </header>

        <div className="stats">
          <div className="card">
            <h3>Total Tasks</h3>
            <h2>{tasks.length}</h2>
          </div>
          <div className="card">
            <h3>Completed</h3>
            <h2>{tasks.filter(t => t.completed).length}</h2>
          </div>
          <div className="card">
            <h3>Pending</h3>
            <h2>{tasks.filter(t => !t.completed).length}</h2>
          </div>
        </div>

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

        <section className="tasks">
          <h2>My Tasks</h2>

          {loading ? <p>Loading...</p> :
            tasks.length === 0 ? <p>No tasks available.</p> :
            tasks.map(task => (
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
                  <button className="delete"
                    onClick={() => deleteTask(task._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          }
        </section>
      </main>
    </div>
  );
}

export default App;