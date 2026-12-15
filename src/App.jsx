import "./App.css";
import LoginPage from "./pages/loginPage";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/router";

function App() {
  return (
    <div>
      <RouterProvider router={router}>
        <LoginPage />
      </RouterProvider>
    </div>
  );
}

export default App;
