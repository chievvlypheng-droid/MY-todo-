import { useAuth } from "../context/authContext";
import { useEffect, useState } from "react";
import HeaderComponent from "../component/headerComponent";

const API_URL = `${import.meta.env.VITE_API_URL}`;

function ImportanceTask() {
  const { accessToken } = useAuth();
  const [importanceTask, setImportanceTask] = useState([]);

  useEffect(() => {
    if (!accessToken) return;

    const fetchImportanceTask = async () => {
      const res = await fetch(`${API_URL}/importanceTask?priority=high`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (res.ok) {
        const result = await res.json();
        setImportanceTask(result.data);
      }
    };
    fetchImportanceTask();
  }, [accessToken]);

  return (
    <div className="min-h-screen bg-slate-100">
      <HeaderComponent />
      <div className="mx-auto max-w-3xl px-4 pt-8 sm:pt-12">
        <h1 className="mb-4 text-xl font-semibold text-slate-900">
          High Priority Tasks
        </h1>

        <ul className="space-y-2 pb-8">
          {importanceTask.length === 0 && (
            <p className="text-center text-sm text-slate-400">
              No high priority tasks
            </p>
          )}
          {importanceTask.map((task) => (
            <li key={task._id} className="rounded-lg bg-white px-4 py-3 shadow">
              <p className="font-medium text-slate-900">{task.title}</p>
              {task.description && (
                <p className="text-sm text-slate-500">{task.description}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ImportanceTask;
