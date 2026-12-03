import { Link, NavLink } from "react-router";
import Logo from "./Logo.jsx";

function Navbar() {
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
          <Link to="/signup" className="btn btn-dark">
            Sign up
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
