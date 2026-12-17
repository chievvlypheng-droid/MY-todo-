// pages/HomePage.jsx
import HeaderComponent from "../component/headerComponent";
import { useEffect, useState } from "react";
import { useAuth } from "../context/authContext";
import BarTask from "../component/TaskBar";

const API_URL = `${import.meta.env.VITE_API_URL}`;

// colors per priority: badge style + left border of the card
const priorityStyles = {
  high: { badge: "bg-red-100 text-red-700", border: "border-l-red-500" },
  medium: {
    badge: "bg-amber-100 text-amber-700",
    border: "border-l-amber-400",
  },
  low: {
    badge: "bg-emerald-100 text-emerald-700",
    border: "border-l-emerald-500",
  },
};

function HomePage() {
  const { accessToken } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "medium",
    dueDate: "",
  });

  const [error, setError] = useState("");

  // edit toggle: editingId = id of the task being edited, null = nobody
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    priority: "medium",
    dueDate: "",
  });

  useEffect(() => {
    if (!accessToken) return; // wait until the token is available

    const fetchTasks = async () => {
      const res = await fetch(`${API_URL}/getAllTask`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (res.ok) {
        const result = await res.json();
        setTasks(result.data);
      }
    };
    fetchTasks();
  }, [accessToken]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddTask = async () => {
    if (!form.title.trim()) {
      setError("Title is required");
      return;
    }
    setError("");

    const body = { ...form, completed: false };
    if (!body.dueDate) delete body.dueDate;

    const res = await fetch(`${API_URL}/addtask`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(body),
    });
    const result = await res.json();
    if (res.ok) {
      setTasks([result.data, ...tasks]);
      setForm({ title: "", description: "", priority: "medium", dueDate: "" });
    } else {
      setError(result.message || "Failed to add task");
    }
  };

  const handleDelete = async (id) => {
    const res = await fetch(`${API_URL}/deleteTaskById/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (res.ok) {
      setTasks(tasks.filter((task) => task._id !== id));
    }
  };

  // Edit button: turn on edit mode for this task and copy its saved values into the form
  const startEdit = (task) => {
    setEditingId(task._id);
    setEditForm({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
    });
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  // Save button: send the edited values to the backend
  const saveEdit = async (id) => {
    if (!editForm.title.trim()) return;

    const body = { ...editForm };
    if (!body.dueDate) delete body.dueDate;

    const res = await fetch(`${API_URL}/updateTaskById/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      const result = await res.json();
      setTasks(tasks.map((t) => (t._id === id ? result.data : t)));
      setEditingId(null);
    }
  };

  const toggleComplete = async (task) => {
    const res = await fetch(`${API_URL}/updateTaskById/${task._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ completed: !task.completed }),
    });

    if (res.ok) {
      const result = await res.json();
      setTasks(tasks.map((t) => (t._id === task._id ? result.data : t)));
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 sm:text-base";

  return (
    <div className="min-h-screen bg-slate-100">
      <HeaderComponent />
      <div className="mx-auto max-w-3xl px-4 pt-8 sm:pt-12">
        {/* ADD FORM */}
        <div className="space-y-3 rounded-2xl bg-white p-5 shadow-md sm:p-6">
          <h2 className="text-lg font-semibold text-slate-900">New Task</h2>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="What needs to be done?"
            className={inputClass}
          />
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description (optional)"
            rows={2}
            className={inputClass}
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="low">Low priority</option>
              <option value="medium">Medium priority</option>
              <option value="high">High priority</option>
            </select>
            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </p>
          )}
          <button
            onClick={handleAddTask}
            className="w-full rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-indigo-700 active:scale-[0.98] sm:w-auto sm:text-base"
          >
            + Add Task
          </button>
        </div>

        {/* FILTER LINKS */}
        <div className="mt-6">
          <BarTask />
        </div>

        {/* TASK LIST */}
        <ul className="mt-4 space-y-3 pb-10">
          {tasks.length === 0 && (
            <p className="py-8 text-center text-sm text-slate-400">
              No tasks yet. Add your first one above.
            </p>
          )}

          {tasks.map((task) => (
            <li
              key={task._id}
              className={`rounded-xl border-l-4 bg-white p-4 shadow-sm transition hover:shadow-md ${
                priorityStyles[task.priority]?.border || "border-l-slate-300"
              }`}
            >
              {editingId === task._id ? (
                // EDIT VIEW
                <div className="space-y-3">
                  <input
                    name="title"
                    value={editForm.title}
                    onChange={handleEditChange}
                    className={inputClass}
                  />
                  <textarea
                    name="description"
                    value={editForm.description}
                    onChange={handleEditChange}
                    rows={2}
                    className={inputClass}
                  />
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <select
                      name="priority"
                      value={editForm.priority}
                      onChange={handleEditChange}
                      className={inputClass}
                    >
                      <option value="low">Low priority</option>
                      <option value="medium">Medium priority</option>
                      <option value="high">High priority</option>
                    </select>
                    <input
                      type="date"
                      name="dueDate"
                      value={editForm.dueDate}
                      onChange={handleEditChange}
                      className={inputClass}
                    />
                  </div>
                  <button
                    onClick={() => saveEdit(task._id)}
                    className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Save
                  </button>
                </div>
              ) : (
                // NORMAL VIEW
                <div className="flex gap-3">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleComplete(task)}
                    className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-indigo-600"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p
                        className={`break-words font-medium ${
                          task.completed
                            ? "text-slate-400 line-through"
                            : "text-slate-900"
                        }`}
                      >
                        {task.title}
                      </p>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                          priorityStyles[task.priority]?.badge ||
                          "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {task.priority}
                      </span>
                    </div>

                    {task.description && (
                      <p className="mt-1 break-words text-sm text-slate-500">
                        {task.description}
                      </p>
                    )}
                    {task.dueDate && (
                      <p className="mt-2 text-xs text-slate-400">
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </p>
                    )}

                    <div className="mt-3 flex justify-between">
                      <button
                        onClick={() => handleDelete(task._id)}
                        className="rounded-lg bg-red-50 px-3 py-1 text-xs font-medium text-red-600 transition hover:bg-red-100"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => startEdit(task)}
                        className="rounded-lg bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600 transition hover:bg-indigo-100"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default HomePage;
