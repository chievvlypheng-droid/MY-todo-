// pages/OAuthCallback.jsx
import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

//With Google login the user leaves your app and comes back, so the frontend needs a page that catches them on return.

export default function OAuthCallback() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = params.get("token");
    if (token) {
      localStorage.setItem("token", token);
      navigate("/HomePage", { replace: true });
    } else {
      navigate("/", { replace: true });
    }
  }, []);

  return <p>Signing you in...</p>;
}
