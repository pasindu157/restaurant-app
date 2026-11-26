import { useState, useEffect } from 'react';
import { X, Star, Clock, Flame, Plus, Minus } from 'lucide-react';
import { formatLKR } from '../data/menuData';
import './DishModal.css';

export default function DishModal({ dish, onClose, onAddWithOptions }) {
  const [quantity, setQuantity] = useState(1);
  const [spiceLevel, setSpiceLevel] = useState('Medium (Colombo Style)');
  const [note, setNote] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!dish) return null;

  const isDrinkOrDessert =
    dish.category === 'Desserts' || dish.category === 'Ceylon Tea & Drinks';

  const handleSubmit = (e) => {
    e.preventDefault();
    const combinedNote = [
      !isDrinkOrDessert ? `Spice: ${spiceLevel}` : '',
      note.trim(),
    ]
      .filter(Boolean)
      .join(' · ');

    onAddWithOptions(dish, quantity, combinedNote);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="dish-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dish-modal-title"
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close dish details"
        >
          <X size={20} />
        </button>

        <div className="dish-modal-media">
          <img src={dish.image} alt={dish.name} className="dish-modal-img" />
        </div>

        <form className="dish-modal-body" onSubmit={handleSubmit}>
          <div className="dish-modal-top">
            <span className="dish-modal-cat">{dish.category}</span>
            <div className="dish-modal-stats">
              <span>
                <Star size={14} fill="currentColor" className="star-icon" /> {dish.rating}
              </span>
              <span>
                <Clock size={14} /> {dish.prepTime}
              </span>
              <span>{dish.calories} kcal</span>
            </div>
          </div>

          <h2 id="dish-modal-title" className="dish-modal-title">
            {dish.name}
          </h2>
          <p className="dish-modal-desc">{dish.description}</p>

          {!isDrinkOrDessert && (
            <div className="dish-modal-field">
              <label className="field-label">
                <Flame size={14} /> Spice Preference
              </label>
              <div className="spice-options">
                {['Mild', 'Medium (Colombo Style)', 'Fiery (Kochchi Hot)'].map(
                  (level) => (
                    <button
                      key={level}
                      type="button"
                      className={`spice-pill ${spiceLevel === level ? 'active' : ''}`}
                      onClick={() => setSpiceLevel(level)}
                    >
                      {level}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          <div className="dish-modal-field">
            <label htmlFor="dish-note" className="field-label">
              Special Instructions (Optional)
            </label>
            <input
              id="dish-note"
              type="text"
              className="field-input"
              placeholder="e.g., Extra pol sambol, no peanuts, less oil..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <div className="dish-modal-footer">
            <div className="modal-qty">
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span className="modal-qty-val">{quantity}</span>
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>

            <button type="submit" className="btn btn-primary modal-add-btn">
              Add to Order · {formatLKR(dish.price * quantity)}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
