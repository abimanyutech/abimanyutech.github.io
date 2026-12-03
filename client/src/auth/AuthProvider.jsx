import { useEffect, useState } from "react";
import { api, TOKEN_KEY } from "../api.js";
import { AuthContext } from "./context.js";

// Keeps the logged-in user for the whole app.
// The login token is kept in localStorage so a refresh keeps you logged in.
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(TOKEN_KEY)));

  // On first load: if we have a token, ask the server who we are
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    api("/me")
      .then((data) => setUser(data.user))
      .catch(() => localStorage.removeItem(TOKEN_KEY)) // expired or invalid
      .finally(() => setLoading(false));
  }, []);

  function saveSession({ token, user }) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.removeItem("user"); // old browser-only signup data
    setUser(user);
  }

  async function signup(form) {
    saveSession(await api("/signup", { method: "POST", body: form }));
  }

  async function login(form) {
    saveSession(await api("/login", { method: "POST", body: form }));
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
