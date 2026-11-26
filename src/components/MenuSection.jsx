import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, DIETARY_FILTERS, MENU_ITEMS } from '../data/menuData';
import DishCard from './DishCard';
import './MenuSection.css';

export default function MenuSection({
  cart,
  onAdd,
  onUpdateQty,
  onSelectDish,
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeDietary, setActiveDietary] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesDietary =
        activeDietary === 'All' || item.tags.includes(activeDietary);
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesCategory && matchesDietary && matchesSearch;
    });
  }, [activeCategory, activeDietary, searchQuery]);

  const getCartQuantity = (dishId) =>
    cart
      .filter((entry) => entry.id === dishId)
      .reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <section id="menu" className="menu-section">
      <div className="container">
        <div className="menu-header">
          <div>
            <span className="section-kicker">Fresh From Our Hearth</span>
            <h2 className="section-title">Our Sri Lankan Menu</h2>
          </div>
          <p className="menu-subtitle">
            Prepared to order with hand-roasted Ceylon spices, fresh coconut milk,
            and daily market catch.
          </p>
        </div>

        <div className="menu-controls">
          <div className="search-box">
            <Search size={18} className="search-icon" />
            <input
              type="search"
              placeholder="Search kottu, crab curry, hoppers, watalappan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
              aria-label="Search menu items"
            />
          </div>

          <div className="dietary-bar" role="group" aria-label="Dietary filter">
            <SlidersHorizontal size={15} className="dietary-icon" />
            {DIETARY_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`dietary-pill ${activeDietary === filter ? 'active' : ''}`}
                onClick={() => setActiveDietary(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="category-tabs" role="tablist" aria-label="Menu categories">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`category-tab ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredItems.length === 0 ? (
          <div className="menu-empty">
            <p>No dishes match your current filters.</p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setActiveCategory('All');
                setActiveDietary('All');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="menu-grid">
            {filteredItems.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                quantityInCart={getCartQuantity(dish.id)}
                onAdd={onAdd}
                onUpdateQty={onUpdateQty}
                onSelectDish={onSelectDish}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
