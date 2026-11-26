import { useState } from 'react';
import { Flame, ShoppingBag, Calendar, Menu, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import './Navbar.css';

export default function Navbar({ cartCount, onOpenCart, onOpenReservation }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Menu', href: '#menu' },
    { label: 'About', href: '#about' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="navbar-brand">
          <span className="brand-icon" aria-hidden="true">
            <Flame size={20} />
          </span>
          <span className="brand-text">{RESTAURANT_INFO.name}</span>
        </a>

        <nav className="navbar-links" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="btn btn-secondary nav-reserve-btn"
            onClick={onOpenReservation}
          >
            <Calendar size={16} />
            <span>Reserve Table</span>
          </button>

          <button
            type="button"
            className="cart-trigger"
            onClick={onOpenCart}
            aria-label={`Open order bag (${cartCount} items)`}
          >
            <ShoppingBag size={20} />
            <span className="cart-trigger-label">Order</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <nav className="mobile-drawer-links" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-nav-link"
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              className="btn btn-primary mobile-reserve-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
            >
              <Calendar size={16} />
              <span>Reserve a Table</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
