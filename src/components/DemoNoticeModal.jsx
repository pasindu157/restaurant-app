import { useState, useEffect, useCallback } from "react";
import {
  Sparkles,
  Phone,
  Mail,
  MessageCircle,
  Globe,
  X,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import "./DemoNoticeModal.css";

export default function DemoNoticeModal({ isOpen, onClose }) {
  const [dontShowAgain, setDontShowAgain] = useState(false);

  const handleDismiss = useCallback(() => {
    if (dontShowAgain) {
      try {
        localStorage.setItem("hasSeenDemoNotice", "true");
      } catch {
        // Ignore localStorage errors
      }
    }
    onClose();
  }, [dontShowAgain, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleDismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleDismiss]);

  if (!isOpen) return null;

  return (
    <div
      className="demo-modal-backdrop"
      onClick={handleDismiss}
      role="presentation"
    >
      <div
        className="demo-notice-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-notice-title"
      >
        <button
          type="button"
          className="demo-notice-close"
          onClick={handleDismiss}
          aria-label="Close demo notice"
        >
          <X size={20} />
        </button>

        <div className="demo-notice-badge">
          <ShieldAlert size={16} />
          <span>Frontend Showcase Demo</span>
        </div>

        <h2 id="demo-notice-title" className="demo-notice-title">
          Welcome to Ceylon Hearth!
        </h2>

        <p className="demo-notice-desc">
          This website is an <strong>interactive frontend demo</strong> built to
          showcase a modern, high-converting restaurant digital ordering and
          table reservation experience. No live payments or real restaurant
          bookings are processed here.
        </p>

        <div className="demo-pitch-box">
          <div className="demo-pitch-header">
            <Sparkles size={18} className="pitch-icon" />
            <h3>Want a Custom Web App for Your Business?</h3>
          </div>
          <p className="demo-pitch-text">
            Looking for a tailored restaurant ordering system, e-commerce
            storefront, portfolio, or full-stack software for your Sri Lankan or
            international business? Let&apos;s build it together!
          </p>

          <div className="demo-contact-grid">
            <a
              href="https://wa.me/94766491927?text=Hi!%20I%20saw%20your%20restaurant%20demo%20app%20and%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill whatsapp-pill"
            >
              <MessageCircle size={16} />
              <span>WhatsApp / Chat</span>
            </a>

            <a
              href="mailto:nexoradigitalway@gmail.com?subject=Inquiry%20regarding%20Custom%20Restaurant%20App"
              className="contact-pill email-pill"
            >
              <Mail size={16} />
              <span>nexoradigitalway@gmail.com</span>
            </a>

            <a href="tel:+94771234567" className="contact-pill phone-pill">
              <Phone size={16} />
              <span>+94 76 649 1927</span>
            </a>

            <div className="contact-pill portfolio-pill">
              <Globe size={16} />
              <span>Available for Freelance &amp; Contracts</span>
            </div>
          </div>
        </div>

        <div className="demo-notice-footer">
          <label className="demo-checkbox-label">
            <input
              type="checkbox"
              checked={dontShowAgain}
              onChange={(e) => setDontShowAgain(e.target.checked)}
            />
            <span>Don&apos;t show again on this device</span>
          </label>

          <button
            type="button"
            className="btn btn-primary demo-explore-btn"
            onClick={handleDismiss}
          >
            <span>Explore Demo Experience</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
