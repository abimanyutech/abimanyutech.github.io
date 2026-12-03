import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import CategoryIcon from "../components/CategoryIcon.jsx";
import { CATEGORIES, SERVICES, categoryName } from "../data/services.js";

function Home() {
  const location = useLocation();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(null); // null = all

  // Scroll to #services or #how when the nav links are clicked
  useEffect(() => {
    if (location.hash) {
      // getElementById never throws, unlike querySelector("#123")
      const el = document.getElementById(location.hash.slice(1));
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  // The latest booking saved by the Booking page (if any)
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  const nextBooking = bookings[bookings.length - 1];

  // Filter the service cards by search text and category
  const q = query.trim().toLowerCase();
  const visible = SERVICES.filter(
    (s) =>
      (!category || s.category === category) &&
      (!q ||
        s.name.toLowerCase().includes(q) ||
        categoryName(s.category).toLowerCase().includes(q))
  );

  function handleSearch(e) {
    e.preventDefault();
    document.querySelector("#popular")?.scrollIntoView({ behavior: "smooth" });
  }

  function pickCategory(id) {
    setCategory(category === id ? null : id); // click again to clear
    setQuery("");
    document.querySelector("#popular")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <p className="eyebrow">HOME SERVICES NEAR YOU</p>
            <h1>Trusted home services, right at your door.</h1>
            <p className="lead">
              Book cleaning, salon at home, AC repair, plumbing and electricians
              in a few taps. Pick a time, and a professional comes to you.
            </p>

            <form className="search" onSubmit={handleSearch}>
              <label className="search-field">
                What do you need?
                <input
                  type="text"
                  placeholder="e.g. AC service, bathroom cleaning"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
              <button type="submit" className="btn btn-accent">
                Search
              </button>
            </form>

            <div className="chips">
              <span className="muted">Popular:</span>
              {["Deep cleaning", "AC service", "Haircut"].map((term) => (
                <button
                  key={term}
                  type="button"
                  className="chip"
                  onClick={() => {
                    setCategory(null);
                    setQuery(term);
                  }}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          <div className="hero-side">
            <div className="next-booking">
              {nextBooking ? (
                <>
                  <p className="small light">Your latest booking</p>
                  <p className="next-title">{nextBooking.service}</p>
                  <div className="tags">
                    <span className="tag">{nextBooking.date}</span>
                    <span className="tag">{nextBooking.slot}</span>
                    <span className="tag tag-accent">Confirmed</span>
                  </div>
                </>
              ) : (
                <>
                  <p className="small light">No bookings yet</p>
                  <p className="next-title">Book your first service</p>
                  <Link to="/booking" className="btn btn-accent">
                    Book now
                  </Link>
                </>
              )}
            </div>
            <div className="stat stat-amber">
              <p className="stat-num">{CATEGORIES.length}</p>
              <p className="small">Service categories</p>
            </div>
            <div className="stat">
              <p className="stat-num">7 days</p>
              <p className="small muted">Slots open every day</p>
            </div>
          </div>
        </div>
      </section>

      <main className="container">
        {/* Categories */}
        <section id="services" className="section">
          <div className="section-head">
            <h2>What do you need help with?</h2>
            {category && (
              <button type="button" className="link-btn" onClick={() => setCategory(null)}>
                Show all services
              </button>
            )}
          </div>
          <div className="category-grid">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={category === cat.id ? "category active" : "category"}
                onClick={() => pickCategory(cat.id)}
              >
                <span className="icon-box">
                  <CategoryIcon id={cat.id} />
                </span>
                <span className="category-name">{cat.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Popular services */}
        <section id="popular" className="section">
          <h2>{category ? categoryName(category) : "Popular right now"}</h2>
          {visible.length === 0 && (
            <p className="muted">No services match “{query}”. Try another word.</p>
          )}
          <div className="service-grid">
            {visible.map((s) => (
              <article key={s.id} className="service-card">
                <span className="pill">{categoryName(s.category)}</span>
                <h3>{s.name}</h3>
                <p className="muted">{s.desc}</p>
                <div className="service-foot">
                  <span>
                    <strong>{s.price ? `From ₹${s.price}` : "Price coming soon"}</strong>
                    {s.duration && <span className="muted"> · {s.duration}</span>}
                  </span>
                  <Link
                    to={`/booking?service=${encodeURIComponent(s.name)}`}
                    className="btn btn-dark"
                  >
                    Book
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="section">
          <h2>How Doorly works</h2>
          <ol className="steps">
            <li className="step">
              <span className="step-num">1</span>
              <h3>Choose a service</h3>
              <p className="muted">
                Browse categories or search, and see what is included before you book.
              </p>
            </li>
            <li className="step">
              <span className="step-num">2</span>
              <h3>Pick a date and slot</h3>
              <p className="muted">Only open slots are shown, so there is no double booking.</p>
            </li>
            <li className="step">
              <span className="step-num step-num-accent">3</span>
              <h3>A pro comes to your door</h3>
              <p className="muted">Track the booking in My bookings, and pay securely online.</p>
            </li>
          </ol>
        </section>

        {/* Call to action */}
        <section className="section cta-wrap">
          <div className="cta">
            <div>
              <h2>Get your home sorted this week.</h2>
              <p className="light">
                Create a free account to book and manage all your services in one place.
              </p>
            </div>
            <Link to="/signup" className="btn btn-accent btn-lg">
              Create free account
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;
