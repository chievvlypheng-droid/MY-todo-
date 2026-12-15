import { Link } from "react-router-dom";

function BarTask() {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl bg-white p-2 shadow">
      <Link
        to="/completed"
        className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-emerald-100 hover:text-emerald-700"
      >
        Complete
      </Link>
      <Link
        to="/incomplete"
        className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-amber-100 hover:text-amber-700"
      >
        Incomplete
      </Link>
      <Link
        to="/priority"
        className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-indigo-100 hover:text-indigo-700"
      >
        Priority
      </Link>
    </div>
  );
}

export default BarTask;
