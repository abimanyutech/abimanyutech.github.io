import { Link, NavLink } from "react-router";
import Logo from "./Logo.jsx";
import { useAuth } from "../auth/context.js";

function Navbar() {
  const { user, loading } = useAuth();

  return (
    <header className="site-header">
      <nav className="container nav">
        <Link to="/" className="nav-logo" aria-label="Doorly home">
          <Logo size={34} />
        </Link>

        <div className="nav-links">
          <Link to="/#services">Services</Link>
          <Link to="/#how">How it works</Link>
          <NavLink to="/booking">My bookings</NavLink>
          {loading ? null : user ? (
            <NavLink to="/profile" className="nav-user">
              <span className="avatar" aria-hidden="true">
                {user.name.charAt(0).toUpperCase()}
              </span>
              {user.name.split(" ")[0]}
            </NavLink>
          ) : (
            <>
              <NavLink to="/login">Log in</NavLink>
              <Link to="/signup" className="btn btn-dark">
                Sign up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
