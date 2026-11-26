import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import DishModal from './components/DishModal';
import CartDrawer from './components/CartDrawer';
import ReservationModal from './components/ReservationModal';
import DemoNoticeModal from './components/DemoNoticeModal';

export default function App() {
  const [cart, setCart] = useState([]);
  const [selectedDish, setSelectedDish] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isDemoNoticeOpen, setIsDemoNoticeOpen] = useState(() => {
    try {
      return !localStorage.getItem('hasSeenDemoNotice');
    } catch {
      return true;
    }
  });

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (dish, quantity = 1, note = '') => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (entry) => entry.id === dish.id && (entry.note || '') === note
      );
      if (existingIndex > -1) {
        return prev.map((entry, idx) =>
          idx === existingIndex
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry
        );
      }
      return [...prev, { ...dish, quantity, note }];
    });
  };

  const handleUpdateQtyByDish = (dishId, nextQty) => {
    setCart((prev) => {
      if (nextQty <= 0) {
        return prev.filter((entry) => entry.id !== dishId);
      }
      const firstIndex = prev.findIndex((entry) => entry.id === dishId);
      if (firstIndex === -1) return prev;

      return prev.map((entry, idx) =>
        idx === firstIndex ? { ...entry, quantity: nextQty } : entry
      );
    });
  };

  const handleUpdateCartItemQty = (itemIndex, nextQty) => {
    setCart((prev) => {
      if (nextQty <= 0) {
        return prev.filter((_, idx) => idx !== itemIndex);
      }
      return prev.map((entry, idx) =>
        idx === itemIndex ? { ...entry, quantity: nextQty } : entry
      );
    });
  };

  const handleRemoveCartItem = (itemIndex) => {
    setCart((prev) => prev.filter((_, idx) => idx !== itemIndex));
  };

  return (
    <div className="app-shell">
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenReservation={() => setIsReservationOpen(true)}
      />

      <main>
        <Hero onOpenReservation={() => setIsReservationOpen(true)} />
        <MenuSection
          cart={cart}
          onAdd={(dish) => handleAddToCart(dish, 1, '')}
          onUpdateQty={handleUpdateQtyByDish}
          onSelectDish={setSelectedDish}
        />
        <AboutSection />
      </main>

      <Footer onOpenReservation={() => setIsReservationOpen(true)} />

      <DishModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddWithOptions={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateItemQty={handleUpdateCartItemQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
      />

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      <DemoNoticeModal
        isOpen={isDemoNoticeOpen}
        onClose={() => setIsDemoNoticeOpen(false)}
      />
    </div>
  );
}
