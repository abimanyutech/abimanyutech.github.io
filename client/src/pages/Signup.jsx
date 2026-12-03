import { useState } from "react";
import { useNavigate } from "react-router";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});

  // One function updates any field, using the input's "name"
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Validation rules (like $request->validate() in Laravel)
  function validate() {
    const err = {};
    if (!form.name.trim()) err.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email";
    if (form.password.length < 6) err.password = "At least 6 characters";
    if (form.password !== form.confirm) err.confirm = "Passwords do not match";
    return err;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length > 0) return; // stop if any error

    // For now, save the user in the browser (later: send to the API)
    localStorage.setItem(
      "user",
      JSON.stringify({ name: form.name, email: form.email })
    );
    navigate("/booking");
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

        <button type="submit" className="btn btn-dark">Sign up</button>
      </form>
    </div>
  );
}

export default Signup;
