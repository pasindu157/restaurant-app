import { Flame, MapPin, Phone, Clock } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import './Footer.css';

export default function Footer({ onOpenReservation }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <div className="footer-brand">
            <span className="brand-icon" aria-hidden="true">
              <Flame size={18} />
            </span>
            <span>{RESTAURANT_INFO.name}</span>
          </div>
          <p className="footer-tagline">{RESTAURANT_INFO.description}</p>
        </div>

        <div className="footer-col">
          <h4>Visit Us</h4>
          <ul className="footer-list">
            <li>
              <MapPin size={15} />
              <span>{RESTAURANT_INFO.address}</span>
            </li>
            <li>
              <Phone size={15} />
              <span>{RESTAURANT_INFO.phone}</span>
            </li>
            <li>
              <Clock size={15} />
              <span>{RESTAURANT_INFO.hours}</span>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#menu">Our Menu</a>
            <a href="#about">Our Heritage</a>
            <button
              type="button"
              className="footer-link-btn"
              onClick={onOpenReservation}
            >
              Reserve a Table
            </button>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} {RESTAURANT_INFO.name}, Colombo.
          Frontend Demo App.
        </p>
      </div>
    </footer>
  );
}
