import { ArrowRight, Clock, MapPin, Star } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import './Hero.css';

export default function Hero({ onOpenReservation }) {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <Star size={14} fill="currentColor" />
            <span>4.9 Rated Colombo Bistro</span>
          </div>

          <h1 className="hero-title">
            Clay-Pot Craft &amp; <em>Island</em> Flavours
          </h1>

          <p className="hero-description">{RESTAURANT_INFO.description}</p>

          <div className="hero-cta">
            <a href="#menu" className="btn btn-primary">
              <span>Explore Menu</span>
              <ArrowRight size={18} />
            </a>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onOpenReservation}
            >
              Reserve a Table
            </button>
          </div>

          <div className="hero-meta">
            <div className="hero-meta-item">
              <Clock size={16} />
              <span>{RESTAURANT_INFO.hours}</span>
            </div>
            <div className="hero-meta-item">
              <MapPin size={16} />
              <span>{RESTAURANT_INFO.address}</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            <img
              src={RESTAURANT_INFO.heroImage}
              alt="Warmly lit dining room at Ceylon Hearth in Colombo"
              className="hero-image"
            />
          </div>
          <div className="hero-floating-card">
            <span className="floating-card-kicker">Chef&apos;s Tonight Pick</span>
            <strong className="floating-card-title">Negombo Lagoon Crab Curry</strong>
            <span className="floating-card-sub">Clay-pot spiced · Rs. 4,200</span>
          </div>
        </div>
      </div>
    </section>
  );
}
