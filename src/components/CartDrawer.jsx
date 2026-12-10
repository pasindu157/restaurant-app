import { useState, useEffect, useRef } from "react";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  CheckCircle2,
  MapPin,
  Store,
  UtensilsCrossed,
  MessageCircle,
} from "lucide-react";
import { formatLKR } from "../data/menuData";
import "./CartDrawer.css";

const ORDER_TYPES = [
  { id: "delivery", label: "Colombo Delivery", icon: MapPin },
  { id: "pickup", label: "Self-Pickup", icon: Store },
  { id: "dine-in", label: "Dine-In", icon: UtensilsCrossed },
];

function generateOrderRef() {
  return `CH-${Math.floor(1000 + Math.random() * 9000)}`;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateItemQty,
  onRemoveItem,
  onClearCart,
}) {
  const [orderType, setOrderType] = useState("delivery");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [placedOrder, setPlacedOrder] = useState(null);
  const formRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const serviceCharge = Math.round(subtotal * 0.1);
  const deliveryFee = orderType === "delivery" && cart.length > 0 ? 350 : 0;
  const total = subtotal + serviceCharge + deliveryFee;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const orderRef = generateOrderRef();
    setPlacedOrder({
      ref: orderRef,
      type: orderType,
      name: customerName.trim() || "Guest",
      total,
      eta: orderType === "delivery" ? "35–45 mins" : "15–25 mins",
    });
    onClearCart();
  };

  const handleWhatsAppOrder = () => {
    if (formRef.current && !formRef.current.reportValidity()) {
      return;
    }

    const orderRef = generateOrderRef();
    const typeLabel =
      ORDER_TYPES.find((t) => t.id === orderType)?.label || orderType;

    const itemLines = cart.map((item) => {
      const noteText = item.note ? ` (${item.note})` : "";
      return `• ${item.quantity}x ${item.name}${noteText} — ${formatLKR(
        item.price * item.quantity,
      )}`;
    });

    const lines = [
      `*Ceylon Hearth — New Order (#${orderRef})*`,
      `Order Type: ${typeLabel}`,
      `Name: ${customerName.trim()}`,
      `Mobile: ${customerPhone.trim()}`,
      orderType === "delivery" ? `Address: ${deliveryAddress.trim()}` : null,
      orderType === "dine-in" && tableNumber.trim()
        ? `Table: ${tableNumber.trim()}`
        : null,
      "",
      "*Items:*",
      ...itemLines,
      "",
      `Subtotal: ${formatLKR(subtotal)}`,
      `Service Charge (10%): ${formatLKR(serviceCharge)}`,
      deliveryFee > 0
        ? `Colombo Delivery Fee: ${formatLKR(deliveryFee)}`
        : null,
      `*Total: ${formatLKR(total)}*`,
    ].filter((line) => line !== null);

    const whatsappUrl = `https://wa.me/94766491927?text=${encodeURIComponent(
      lines.join("\n"),
    )}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setPlacedOrder({
      ref: orderRef,
      type: orderType,
      name: customerName.trim() || "Guest",
      total,
      eta: orderType === "delivery" ? "35–45 mins" : "15–25 mins",
    });
    onClearCart();
  };

  const handleCloseDrawer = () => {
    setPlacedOrder(null);
    onClose();
  };

  return (
    <div
      className="drawer-backdrop"
      onClick={handleCloseDrawer}
      role="presentation"
    >
      <aside
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Your Order Bag"
      >
        <div className="drawer-header">
          <div className="drawer-title-group">
            <ShoppingBag size={20} className="drawer-icon" />
            <h2>Your Order</h2>
          </div>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={handleCloseDrawer}
            aria-label="Close order drawer"
          >
            <X size={20} />
          </button>
        </div>

        {placedOrder ? (
          <div className="order-success">
            <div className="success-icon-wrap">
              <CheckCircle2 size={44} />
            </div>
            <h3>Order Confirmed!</h3>
            <p className="success-ref">
              Reference: <strong>#{placedOrder.ref}</strong>
            </p>
            <p className="success-msg">
              Thank you, <strong>{placedOrder.name}</strong>. Our kitchen at
              Ceylon Hearth has started preparing your order.
            </p>
            <div className="success-summary-box">
              <div>
                <span>Estimated Time</span>
                <strong>{placedOrder.eta}</strong>
              </div>
              <div>
                <span>Total Paid (Demo)</span>
                <strong>{formatLKR(placedOrder.total)}</strong>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-primary success-done-btn"
              onClick={handleCloseDrawer}
            >
              Back to Menu
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div className="drawer-empty">
            <ShoppingBag size={42} strokeWidth={1.5} />
            <h3>Your bag is empty</h3>
            <p>
              Explore our clay-pot curries, crispy hoppers, and coastal seafood
              to start your order.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleCloseDrawer}
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="drawer-content">
            <div
              className="order-type-tabs"
              role="group"
              aria-label="Order type"
            >
              {ORDER_TYPES.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    type="button"
                    className={`order-type-btn ${orderType === type.id ? "active" : ""}`}
                    onClick={() => setOrderType(type.id)}
                  >
                    <Icon size={15} />
                    <span>{type.label}</span>
                  </button>
                );
              })}
            </div>

            <ul className="cart-items-list">
              {cart.map((item, index) => (
                <li
                  key={`${item.id}-${item.note || ""}-${index}`}
                  className="cart-item"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-img"
                  />
                  <div className="cart-item-info">
                    <div className="cart-item-top">
                      <h4>{item.name}</h4>
                      <button
                        type="button"
                        className="cart-remove-btn"
                        onClick={() => onRemoveItem(index)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    {item.note && <p className="cart-item-note">{item.note}</p>}
                    <div className="cart-item-bottom">
                      <span className="cart-item-price">
                        {formatLKR(item.price * item.quantity)}
                      </span>
                      <div className="qty-stepper">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() =>
                            onUpdateItemQty(index, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() =>
                            onUpdateItemQty(index, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <form
              ref={formRef}
              className="checkout-form"
              onSubmit={handlePlaceOrder}
            >
              <div className="checkout-fields">
                <input
                  type="text"
                  required
                  placeholder="Your Name (e.g., Kasun Perera)"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="field-input"
                />
                <input
                  type="tel"
                  required
                  placeholder="Mobile Number (e.g., 077 123 4567)"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="field-input"
                />
                {orderType === "delivery" && (
                  <input
                    type="text"
                    required
                    placeholder="Colombo Delivery Address (e.g., 18 Ward Place, Colombo 07)"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="field-input"
                  />
                )}
                {orderType === "dine-in" && (
                  <input
                    type="text"
                    placeholder="Table Number (Optional, e.g., Table 04)"
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="field-input"
                  />
                )}
              </div>

              <div className="bill-summary">
                <div className="bill-row">
                  <span>Subtotal</span>
                  <span>{formatLKR(subtotal)}</span>
                </div>
                <div className="bill-row">
                  <span>Service Charge (10%)</span>
                  <span>{formatLKR(serviceCharge)}</span>
                </div>
                {deliveryFee > 0 && (
                  <div className="bill-row">
                    <span>Colombo Delivery Fee</span>
                    <span>{formatLKR(deliveryFee)}</span>
                  </div>
                )}
                <div className="bill-row bill-total">
                  <span>Total</span>
                  <span>{formatLKR(total)}</span>
                </div>
              </div>

              <div className="checkout-actions">
                <button
                  type="submit"
                  className="btn btn-primary place-order-btn"
                >
                  Place Order · {formatLKR(total)}
                </button>
                <button
                  type="button"
                  className="btn whatsapp-order-btn"
                  onClick={handleWhatsAppOrder}
                >
                  <MessageCircle size={18} />
                  <span>Order via WhatsApp · {formatLKR(total)}</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </aside>
    </div>
  );
}
