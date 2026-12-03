import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../auth/context.js";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Enter your email and password");
      return;
    }
    setError("");
    setSaving(true);
    try {
      await login(form);
      navigate("/profile");
    } catch (apiErr) {
      setError(apiErr.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="card">
      <h1>Log in</h1>
      <p className="muted">Welcome back to Doorly.</p>

      <form onSubmit={handleSubmit} noValidate>
        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
          />
        </label>

        <label>
          Password
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
          />
        </label>

        {error && <small>{error}</small>}
        <button type="submit" className="btn btn-dark" disabled={saving}>
          {saving ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="muted switch-auth">
        New to Doorly? <Link to="/signup">Create an account</Link>
      </p>
    </div>
  );
}

export default Login;
