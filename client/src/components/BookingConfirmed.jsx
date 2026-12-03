import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

// "2026-12-05" -> "Saturday, 5 December 2026"
function prettyDate(ymd) {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Popup shown right after a booking is made.
// Uses the browser's <dialog>, so Esc closes it and focus stays inside it.
function BookingConfirmed({ booking, onClose }) {
  const ref = useRef(null);
  const [closing, setClosing] = useState(false);

  // Open as a modal once it is on the page. No close() on cleanup: in dev,
  // StrictMode runs effects twice, and close() would fire onClose and hide it.
  // Removing the element from the page already takes the popup away.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  // Play the closing animation first, then remove the popup.
  // People who turn off motion in their system settings skip the animation.
  function requestClose() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) onClose();
    else setClosing(true);
  }

  function handleAnimationEnd(e) {
    if (closing && e.target === ref.current) onClose();
  }

  // Esc: run our animated close instead of the browser's instant one
  function handleCancel(e) {
    e.preventDefault();
    requestClose();
  }

  // Click on the dark background (outside the card) closes it
  function handleBackdrop(e) {
    if (e.target === ref.current) requestClose();
  }

  return (
    <dialog
      ref={ref}
      className={closing ? "confirm-dialog closing" : "confirm-dialog"}
      aria-labelledby="confirm-title"
      onCancel={handleCancel}
      onClose={onClose}
      onClick={handleBackdrop}
      onAnimationEnd={handleAnimationEnd}
    >
      <div className="confirm-card">
        <span className="confirm-icon" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path className="confirm-tick" d="M5 12l5 5L20 7" />
          </svg>
        </span>

        <h2 id="confirm-title">Booking confirmed!</h2>
        <p className="muted">
          Thanks, {booking.name}. A professional will come to your door.
        </p>

        <dl className="confirm-details">
          <dt>Service</dt>
          <dd>{booking.service}</dd>
          <dt>Date</dt>
          <dd>{prettyDate(booking.date)}</dd>
          <dt>Time</dt>
          <dd>{booking.slot}</dd>
          <dt>Booking ID</dt>
          <dd>#{String(booking.id).slice(-6)}</dd>
        </dl>

        <div className="confirm-actions">
          <button type="button" className="btn btn-dark" onClick={requestClose} autoFocus>
            Done
          </button>
          <Link to="/profile" className="btn-ghost">
            View in my profile
          </Link>
        </div>
      </div>
    </dialog>
  );
}

export default BookingConfirmed;
