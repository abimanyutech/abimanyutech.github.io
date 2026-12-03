import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../auth/context.js";

function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  // One function updates any field, using the input's "name"
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Quick checks in the browser (the server checks again)
  function validate() {
    const err = {};
    if (!form.name.trim()) err.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email";
    if (form.password.length < 8) err.password = "At least 8 characters";
    if (form.password !== form.confirm) err.confirm = "Passwords do not match";
    return err;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    setFormError("");
    if (Object.keys(err).length > 0) return; // stop if any error

    setSaving(true);
    try {
      await signup({ name: form.name, email: form.email, password: form.password });
      navigate("/profile");
    } catch (apiErr) {
      setErrors(apiErr.errors);
      if (Object.keys(apiErr.errors).length === 0) setFormError(apiErr.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="card">
      <h1>Create your account</h1>
      <p className="muted">Book trusted home services in a few taps.</p>

      <form onSubmit={handleSubmit} noValidate>
        <label>
          Full name
          <input
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <small>{errors.name}</small>}
        </label>

        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <small>{errors.email}</small>}
        </label>

        <label>
          Password
          <input
            name="password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
          />
          {errors.password && <small>{errors.password}</small>}
        </label>

        <label>
          Confirm password
          <input
            name="confirm"
            type="password"
            autoComplete="new-password"
            value={form.confirm}
            onChange={handleChange}
          />
          {errors.confirm && <small>{errors.confirm}</small>}
        </label>

        {formError && <small>{formError}</small>}
        <button type="submit" className="btn btn-dark" disabled={saving}>
          {saving ? "Creating account…" : "Sign up"}
        </button>
      </form>

      <p className="muted switch-auth">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </div>
  );
}

export default Signup;
