import { Link, Navigate, useNavigate } from "react-router";
import { useAuth } from "../auth/context.js";

function Profile() {
  const navigate = useNavigate();
  const { user, loading, logout } = useAuth();

  if (loading) return <div className="card"><p className="muted">Loading…</p></div>;
  if (!user) return <Navigate to="/login" replace />;

  // Bookings are still kept in this browser for now (moving to the server next)
  let bookings;
  try {
    bookings = (JSON.parse(localStorage.getItem("bookings")) || []).filter(
      (b) => b.userId === user.id
    );
  } catch {
    bookings = [];
  }

  const joined = new Date(user.createdAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="card">
      <div className="profile-head">
        <span className="avatar avatar-lg" aria-hidden="true">
          {user.name.charAt(0).toUpperCase()}
        </span>
        <div>
          <h1>{user.name}</h1>
          <p className="muted small">Member since {joined}</p>
        </div>
      </div>

      <dl className="profile-details">
        <dt>Name</dt>
        <dd>{user.name}</dd>
        <dt>Email</dt>
        <dd>{user.email}</dd>
      </dl>

      <h2>Your bookings</h2>
      {bookings.length === 0 ? (
        <p className="muted">No bookings yet.</p>
      ) : (
        <ul className="list">
          {bookings.map((b) => (
            <li key={b.id}>
              <span>
                {b.service} · {b.date} · {b.slot}
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className="profile-actions">
        <Link to="/booking" className="btn btn-accent">
          Book a service
        </Link>
        <button type="button" className="btn-ghost" onClick={handleLogout}>
          Log out
        </button>
      </div>
    </div>
  );
}

export default Profile;
