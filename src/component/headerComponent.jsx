import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

function HeaderComponent() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handlelogOut = async () => {
    await logout();
    navigate("/", { replace: true });
  };

  return (
    <div>
      <div className="flex flex-row flex-wrap items-center justify-center gap-1 bg-indigo-600 px-2 py-2 shadow-md sm:justify-start sm:gap-2 sm:px-6 sm:py-3">
        <Link
          to={"/"}
          className="rounded-md px-3 py-2 text-xs font-medium text-indigo-100 transition hover:bg-indigo-500 hover:text-white sm:px-4 sm:text-sm"
        >
          Login
        </Link>
        <Link
          to={"/homePage"}
          className="rounded-md px-3 py-2 text-xs font-medium text-indigo-100 transition hover:bg-indigo-500 hover:text-white sm:px-4 sm:text-sm"
        >
          Home Page
        </Link>
        <Link
          to={"/ProfilePage"}
          className="rounded-md px-3 py-2 text-xs font-medium text-indigo-100 transition hover:bg-indigo-500 hover:text-white sm:px-4 sm:text-sm"
        >
          User Profile
        </Link>

        <div className="flex items-center gap-2 sm:ml-auto">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-bold uppercase text-indigo-600">
            {user?.name?.[0]}
          </div>
          <button
            onClick={handlelogOut}
            className="rounded-md bg-indigo-800 px-3 py-2 text-xs font-medium text-white transition hover:bg-indigo-900 sm:text-sm"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default HeaderComponent;
