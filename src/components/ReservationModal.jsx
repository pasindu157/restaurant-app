import { useState, useEffect } from 'react';
import { X, Calendar, Users, Clock, CheckCircle2, Sparkles } from 'lucide-react';
import './ReservationModal.css';

const TIME_SLOTS = [
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '6:30 PM',
  '7:30 PM',
  '8:30 PM',
  '9:30 PM',
];

const SEATING_AREAS = [
  'Courtyard Verandah',
  'Indoor AC Dining',
  "Chef's Hopper Counter",
];

export default function ReservationModal({ isOpen, onClose }) {
  const today = new Date().toISOString().split('T')[0];

  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState(today);
  const [timeSlot, setTimeSlot] = useState('7:30 PM');
  const [seating, setSeating] = useState('Courtyard Verandah');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [occasion, setOccasion] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const bookingRef = `TBL-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedBooking({
      ref: bookingRef,
      name: name.trim() || 'Guest',
      guests,
      date,
      timeSlot,
      seating,
    });
  };

  const handleClose = () => {
    setConfirmedBooking(null);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleClose} role="presentation">
      <div
        className="reservation-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-title"
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={handleClose}
          aria-label="Close reservation modal"
        >
          <X size={20} />
        </button>

        {confirmedBooking ? (
          <div className="reservation-success">
            <div className="success-icon-wrap">
              <CheckCircle2 size={44} />
            </div>
            <h3>Table Reserved!</h3>
            <p className="success-ref">
              Booking ID: <strong>#{confirmedBooking.ref}</strong>
            </p>
            <p className="success-msg">
              We look forward to welcoming <strong>{confirmedBooking.name}</strong>{' '}
              to Ceylon Hearth in Colombo 07.
            </p>
            <div className="booking-details-card">
              <div>
                <span>Guests</span>
                <strong>{confirmedBooking.guests} People</strong>
              </div>
              <div>
                <span>Date &amp; Time</span>
                <strong>
                  {confirmedBooking.date} · {confirmedBooking.timeSlot}
                </strong>
              </div>
              <div>
                <span>Seating</span>
                <strong>{confirmedBooking.seating}</strong>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-primary reservation-done-btn"
              onClick={handleClose}
            >
              Done
            </button>
          </div>
        ) : (
          <form className="reservation-form" onSubmit={handleSubmit}>
            <div className="reservation-header">
              <span className="section-kicker">Cinnamon Gardens, Colombo 07</span>
              <h2 id="reservation-title">Reserve a Table</h2>
              <p>Book your spot for lunch or wood-fired dinner.</p>
            </div>

            <div className="res-row-2">
              <div className="res-field">
                <label className="field-label">
                  <Users size={14} /> Guests
                </label>
                <div className="guest-pills">
                  {[1, 2, 4, 6, 8].map((count) => (
                    <button
                      key={count}
                      type="button"
                      className={`spice-pill ${guests === count ? 'active' : ''}`}
                      onClick={() => setGuests(count)}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </div>

              <div className="res-field">
                <label htmlFor="res-date" className="field-label">
                  <Calendar size={14} /> Date
                </label>
                <input
                  id="res-date"
                  type="date"
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="field-input"
                  required
                />
              </div>
            </div>

            <div className="res-field">
              <label className="field-label">
                <Clock size={14} /> Select Time
              </label>
              <div className="time-grid">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className={`spice-pill ${timeSlot === slot ? 'active' : ''}`}
                    onClick={() => setTimeSlot(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="res-field">
              <label className="field-label">
                <Sparkles size={14} /> Seating Preference
              </label>
              <div className="seating-grid">
                {SEATING_AREAS.map((area) => (
                  <button
                    key={area}
                    type="button"
                    className={`spice-pill ${seating === area ? 'active' : ''}`}
                    onClick={() => setSeating(area)}
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>

            <div className="res-row-2">
              <input
                type="text"
                required
                placeholder="Full Name (e.g., Dilani Silva)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="field-input"
              />
              <input
                type="tel"
                required
                placeholder="Mobile (e.g., 077 456 7890)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="field-input"
              />
            </div>

            <input
              type="text"
              placeholder="Special occasion or dietary note (Optional)"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="field-input"
            />

            <button type="submit" className="btn btn-primary res-submit-btn">
              Confirm Reservation
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
