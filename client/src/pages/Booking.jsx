import { useState, useEffect } from "react";
import { Link } from "react-router";

const SERVICES = ["Consultation", "Haircut", "Doctor Visit", "Car Service"];
const SLOTS = ["10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"];

function Booking() {
  // The user saved by the Sign Up page
  const user = JSON.parse(localStorage.getItem("user"));

  const [service, setService] = useState(SERVICES[0]);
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

  function handleBook(e) {
    e.preventDefault();
    if (!date || !slot) {
      setMessage("Please pick a date and a time slot.");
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
        <Link to="/signup">Go to Sign Up</Link>
      </div>
    );
  }

  return (
    <div className="card">
      <h1>Hi {user.name}, book a slot</h1>

      <form onSubmit={handleBook}>
        <label>
          Service
          <select value={service} onChange={(e) => setService(e.target.value)}>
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
            onChange={(e) => setDate(e.target.value)}
          />
        </label>

        {date && (
          <div className="slots">
            {SLOTS.map((time) => (
              <button
                type="button"
                key={time}
                disabled={isTaken(time)}
                className={slot === time ? "slot selected" : "slot"}
                onClick={() => setSlot(time)}
              >
                {time}
              </button>
            ))}
          </div>
        )}

        <button type="submit">Confirm Booking</button>
        {message && <p className="message">{message}</p>}
      </form>

      <h2>Your bookings</h2>
      {bookings.length === 0 && <p>No bookings yet.</p>}
      <ul className="list">
        {bookings.map((b) => (
          <li key={b.id}>
            <span>
              {b.service} · {b.date} · {b.slot}
            </span>
            <button onClick={() => cancel(b.id)}>Cancel</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Booking;