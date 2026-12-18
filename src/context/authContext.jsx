// context/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from "react";

// Base URL of your backend. Uses .env value if it exists, otherwise localhost.
const API = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// PIECE 1: create the "noticeboard". null = nothing written on it yet.
const AuthContext = createContext(null);

// PIECE 2: the Provider. It fills the board and wraps the whole app.
export function AuthProvider({ children }) {
  // PIECE 3: the memory (state). Lost on reload, so we restore it below.
  const [user, setUser] = useState(null); // who is logged in (null = nobody)
  const [accessToken, setAccessToken] = useState(null); // the 15-minute "sticky note"
  const [loading, setLoading] = useState(true); // true = still checking the cookie

  // PIECE 4a: ask the backend "do I still have a valid refresh cookie?"
  // Used on every page load, and by the Google callback page.
  const refreshSession = async () => {
    try {
      const res = await fetch(`${API}/auth/refresh`, {
        method: "POST",
        credentials: "include", // send the httpOnly cookie to the backend
      });

      // 401 etc. means no valid cookie, so nobody is logged in
      if (!res.ok) throw new Error("No session");

      const data = await res.json();
      setAccessToken(data.accessToken); // fresh token from backend
      setUser(data.user); // fresh user info from backend
      return true; // tell the caller: success
    } catch {
      setAccessToken(null);
      setUser(null);
      return false; // tell the caller: not logged in
    } finally {
      setLoading(false); // checking is finished, success or fail
    }
  };

  // PIECE 5: reload protection. Runs once when the app first appears.
  useEffect(() => {
    refreshSession();
  }, []);

  // PIECE 4b: email + password login.
  // Pattern: call backend -> read answer -> update state.
  const login = async (email, password) => {
    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include", // allow the backend to set the refresh cookie
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    // if the backend says no, throw so the LoginPage can show the message
    if (!res.ok) throw new Error(data.message || "Login failed");

    setAccessToken(data.accessToken);
    setUser(data.user);
  };

  // PIECE 4c: logout. Backend deletes the cookie, we clear the memory.
  const logout = async () => {
    await fetch(`${API}/auth/logout`, {
      method: "POST",
      credentials: "include",
    });
    setAccessToken(null);
    setUser(null);
  };

  // What is written on the noticeboard.
  // Any component inside the Provider can read these.
  return (
    <AuthContext.Provider
      value={{ user, accessToken, loading, login, logout, refreshSession }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// PIECE 6: shortcut so components write useAuth() instead of useContext(AuthContext).
export const useAuth = () => useContext(AuthContext);
