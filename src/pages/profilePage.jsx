// ProfilePage.jsx
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import HeaderComponent from "../component/headerComponent";

function ProfilePage() {
  const { user, loading, logout } = useAuth();

  const navigate = useNavigate();
  const handlelogOut = async () => {
    await logout();
    navigate("/", { replace: true });
  };
  if (loading) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-slate-100">
      <HeaderComponent />
      <div className="flex justify-center px-4 pt-8 sm:pt-12 md:pt-16">
        <div className="w-full max-w-xs rounded-xl bg-white p-6 shadow-lg sm:max-w-sm sm:p-8 md:max-w-md">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600 text-2xl font-bold uppercase text-white sm:h-20 sm:w-20 sm:text-3xl">
            {user?.name?.[0]}
          </div>
          <div className="mb-6 space-y-1 text-center">
            <p className="break-words text-lg font-semibold text-slate-900 sm:text-xl">
              {user?.name}
            </p>
            <p className="break-all text-sm text-slate-500 sm:text-base">
              {user?.email}
            </p>
          </div>
          <button
            onClick={handlelogOut}
            className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 sm:text-base"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
