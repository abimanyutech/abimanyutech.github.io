import { Routes, Route, Link, Navigate } from "react-router";
import Signup from "./pages/Signup.jsx";
import Booking from "./pages/Booking.jsx";
import Logo from "./components/Logo.jsx";


function App() {
  return (
    <div className="app">
      <nav className="nav">
       <Logo size={32} variant="dark" />
        <div>
          <Link to="/signup">Sign Up</Link>
          <Link to="/booking">Booking</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/signup" />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>
    </div>
  );
}

export default App;
