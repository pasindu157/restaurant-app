import { Star, Clock, Plus, Minus, Flame, Leaf } from 'lucide-react';
import { formatLKR } from '../data/menuData';
import './DishCard.css';

export default function DishCard({
  dish,
  quantityInCart,
  onAdd,
  onUpdateQty,
  onSelectDish,
}) {
  const isChefSpecial = dish.tags.includes('Chef Special');
  const isSpicy = dish.tags.includes('Spicy');
  const isVeg = dish.tags.includes('Vegetarian');

  return (
    <article className="dish-card">
      <div
        className="dish-image-wrap"
        onClick={() => onSelectDish(dish)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectDish(dish);
          }
        }}
      >
        <img src={dish.image} alt={dish.name} className="dish-image" loading="lazy" />
        {isChefSpecial && <span className="dish-badge-special">Chef&apos;s Pick</span>}
        <span className="dish-rating-pill">
          <Star size={13} fill="currentColor" />
          <span>{dish.rating.toFixed(1)}</span>
        </span>
      </div>

      <div className="dish-body">
        <div className="dish-meta-row">
          <span className="dish-category">{dish.category}</span>
          <span className="dish-prep">
            <Clock size={13} />
            {dish.prepTime}
          </span>
        </div>

        <h3
          className="dish-title"
          onClick={() => onSelectDish(dish)}
        >
          {dish.name}
        </h3>

        <p className="dish-desc">{dish.description}</p>

        <div className="dish-tags">
          {isVeg && (
            <span className="dish-tag tag-veg">
              <Leaf size={12} /> Veg
            </span>
          )}
          {isSpicy && (
            <span className="dish-tag tag-spicy">
              <Flame size={12} /> Spicy
            </span>
          )}
          {dish.tags.includes('Gluten-Free') && (
            <span className="dish-tag tag-gf">GF</span>
          )}
        </div>

        <div className="dish-footer">
          <span className="dish-price">{formatLKR(dish.price)}</span>

          {quantityInCart > 0 ? (
            <div className="qty-stepper" aria-label={`Quantity for ${dish.name}`}>
              <button
                type="button"
                className="qty-btn"
                onClick={() => onUpdateQty(dish.id, quantityInCart - 1)}
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>
              <span className="qty-value">{quantityInCart}</span>
              <button
                type="button"
                className="qty-btn"
                onClick={() => onUpdateQty(dish.id, quantityInCart + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn-add-dish"
              onClick={() => onAdd(dish)}
            >
              <Plus size={16} />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
