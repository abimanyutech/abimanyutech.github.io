import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import { SERVICES as SERVICE_LIST } from "../data/services.js";

const SERVICES = SERVICE_LIST.map((s) => s.name);
const SLOTS = ["10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"];

function Booking() {
  // The user saved by the Sign Up page
  const user = JSON.parse(localStorage.getItem("user"));

  // If we came from a "Book" button, e.g. /booking?service=Haircut%20at%20home
  const [searchParams] = useSearchParams();
  const fromHome = searchParams.get("service");

  const [service, setService] = useState(
    SERVICES.includes(fromHome) ? fromHome : SERVICES[0]
  );
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [bookings, setBookings] = useState(
    () => JSON.parse(localStorage.getItem("bookings")) || []
  );
  const [message, setMessage] = useState("");

  // Save bookings whenever they change, so they survive a refresh
  useEffect(() => {
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }, [bookings]);

  // Today's date in YYYY-MM-DD, in local time (blocks past dates)
  const today = new Date().toLocaleDateString("en-CA");

  // A slot is taken if the same service, date and time is already booked
  function isTaken(time) {
    return bookings.some(
      (b) => b.service === service && b.date === date && b.slot === time
    );
  }

  // A slot is in the past if the date is today and its time has already gone
  function isPast(time) {
    if (date !== today) return false;
    const [hm, period] = time.split(" ");
    let [h, m] = hm.split(":").map(Number);
    if (period === "PM" && h !== 12) h += 12;
    if (period === "AM" && h === 12) h = 0;
    const now = new Date();
    return h * 60 + m <= now.getHours() * 60 + now.getMinutes();
  }

  function isUnavailable(time) {
    return isTaken(time) || isPast(time);
  }

  // A different service or date may make the chosen slot unavailable: clear it
  function changeService(value) {
    setService(value);
    setSlot("");
  }

  function changeDate(value) {
    setDate(value);
    setSlot("");
  }

  function handleBook(e) {
    e.preventDefault();
    if (!date || !slot) {
      setMessage("Please pick a date and a time slot.");
      return;
    }
    if (isUnavailable(slot)) {
      setSlot("");
      setMessage("That slot is no longer available. Please pick another.");
      return;
    }
    const newBooking = { id: Date.now(), service, date, slot, name: user.name };
    setBookings([...bookings, newBooking]);
    setSlot("");
    setMessage(`Booked ${service} on ${date} at ${slot}.`);
  }

  function cancel(id) {
    setBookings(bookings.filter((b) => b.id !== id));
  }

  // Nobody signed up yet: ask them to sign up first
  if (!user) {
    return (
      <div className="card">
        <h1>Please sign up first</h1>
        <p className="muted">Create a free account to book a service.</p>
        <Link to="/signup" className="btn btn-dark">
          Go to Sign up
        </Link>
      </div>
    );
  }

  return (
    <div className="card">
      <h1>Hi {user.name}, book a slot</h1>

      <form onSubmit={handleBook}>
        <label>
          Service
          <select value={service} onChange={(e) => changeService(e.target.value)}>
            {SERVICES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>

        <label>
          Date
          <input
            type="date"
            min={today}
            value={date}
            onChange={(e) => changeDate(e.target.value)}
          />
        </label>

        {date && (
          <div className="slots">
            {SLOTS.map((time) => (
              <button
                type="button"
                key={time}
                disabled={isUnavailable(time)}
                className={slot === time ? "slot selected" : "slot"}
                onClick={() => setSlot(time)}
              >
                {time}
              </button>
            ))}
          </div>
        )}

        <button type="submit" className="btn btn-accent">
          Confirm booking
        </button>
        {message && <p className="message">{message}</p>}
      </form>

      <h2>Your bookings</h2>
      {bookings.length === 0 && <p className="muted">No bookings yet.</p>}
      <ul className="list">
        {bookings.map((b) => (
          <li key={b.id}>
            <span>
              {b.service} · {b.date} · {b.slot}
            </span>
            <button type="button" className="btn-ghost" onClick={() => cancel(b.id)}>
              Cancel
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Booking;
