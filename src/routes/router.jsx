// router file
import { createBrowserRouter } from "react-router-dom";
import LoginPage from "../pages/loginPage";
import HomePage from "../pages/HomePage";
import OAuthCallback from "../pages/OAuthCallback";
import ProfilePage from "../pages/profilePage";
import CompletedPage from "../pages/completeTask";
import IncompleteTask from "../pages/incompleteTask";
import ImportanceTask from "../pages/priorityTask";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    path: "/oauth/callback",
    element: <OAuthCallback />,
  },
  {
    path: "/HomePage",
    element: <HomePage />,
  },
  {
    path: "/ProfilePage",
    element: <ProfilePage />,
  },
  {
    path: "/completed",
    element: <CompletedPage />,
  },
  { path: "/incomplete", element: <IncompleteTask /> },
  {
    path: "/priority",
    element: <ImportanceTask />,
  },
]);
