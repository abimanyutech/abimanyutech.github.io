import { useState  } from "react";

const SERVICES = ["Consultation","Haircut","Doctor Visite","Car Service"];
const SLOTS = ["10:00 AM","11:00 AM","12:00 PM","2:00 PM","3:00 PM","4:00 PM"];

function Booking() {


    const [service, setService] = useState(SERVICES[0]);
    const [date, setDate] = useState("");
    const [slot, setSlot] = useState("");
    const [bookings, setBookings] = useState([]);
    const [message, setMessage] = useState("");

    function handleBook(e) {

        e.preventDefault();
        if(!date || !slot) {
            setMessage(" Please pick a date and a time slot ");
            return;
        }
        const newBooking = { id:Date.now(), service, date, slot };
        setBookings([...bookings, newBooking]);
        setSlot("");
        setMessage(`Booked ${service} on ${date} at ${slot}.`);

    }

    function cancel(id) {
        setBookings(bookings.filter((b) => b.id !== id));    
    }

    return(
        <div className="card">
            <h1> Book a slot</h1>
            
            <form onSubmit={handleBook}>
                <label>
                    Service
                    <select value = { service } onChange={(e) => setService(e.target.value)}>
                        { SERVICES.map((s) =>(
                            <option key={s}>{s}</option>
                        ))}
                        </select>
                </label>

                <label>
                    date
                    < input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                    </label>

                    {date && (
                        <div className="slots">
                            {SLOTS.map((time) => (
                                <button
                                    type="button"
                                    key={time}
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
                        {bookings.map((b) =>(
                            <li key={b.id}>
                                <span>{b.service} . {b.date} . {b.slot}</span>
                                <button onClick={() => cancel(b.id)}>cancel</button>
                                </li>
                        ))}
                        </ul>
                        </div>

    );
}

export default Booking;