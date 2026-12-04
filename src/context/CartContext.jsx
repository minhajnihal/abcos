/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect, useRef } from "react";

export const CartContext = createContext(null);

const CART_KEY = "abcos_cart";
const COUPON_KEY = "abcos_coupon";

const VALID_COUPONS = {
  WELCOME10: { code: "WELCOME10", discountPercent: 10, description: "10% off your order" },
  ABCOS500: { code: "ABCOS500", flatDiscount: 500, description: "Flat ₹500 off" }
};

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    try {
      const saved = localStorage.getItem(COUPON_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [toastMessage, setToastMessage] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      if (appliedCoupon) {
        localStorage.setItem(COUPON_KEY, JSON.stringify(appliedCoupon));
      } else {
        localStorage.removeItem(COUPON_KEY);
      }
    } catch (e) {
      console.error(e);
    }
  }, [appliedCoupon]);

  const isInCart = (productId, selectedColor = null) => {
    if (selectedColor) {
      return cartItems.some((item) => item.key === `${productId}-${selectedColor}`);
    }
    return cartItems.some((item) => item.product.id === productId);
  };

  const addToCart = (product, quantity = 1, selectedColor = null) => {
    const color = selectedColor || (product.colors && product.colors[0]) || "Standard";
    const itemKey = `${product.id}-${color}`;

    if (cartItems.some((item) => item.key === itemKey)) {
      showToast(`"${product.name}" is already in your cart`);
      return;
    }

    setCartItems((prevItems) => {
      if (prevItems.some((item) => item.key === itemKey)) {
        return prevItems;
      }
      return [...prevItems, { key: itemKey, product, quantity, selectedColor: color }];
    });

    showToast(`Added "${product.name}" to cart`);
  };

  const removeFromCart = (itemKey) => {
    setCartItems((prev) => prev.filter((item) => item.key !== itemKey));
  };

  const updateQuantity = (itemKey, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemKey);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.key === itemKey ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (code) => {
    const trimmed = (code || "").trim().toUpperCase();
    if (VALID_COUPONS[trimmed]) {
      setAppliedCoupon(VALID_COUPONS[trimmed]);
      showToast(`Coupon "${trimmed}" applied`);
      return { success: true, coupon: VALID_COUPONS[trimmed] };
    }
    return { success: false, message: "Invalid promo code. Try WELCOME10 or ABCOS500" };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast("Coupon removed");
  };

  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountPercent) {
      discount = Math.round((subtotal * appliedCoupon.discountPercent) / 100);
    } else if (appliedCoupon.flatDiscount) {
      discount = Math.min(subtotal, appliedCoupon.flatDiscount);
    }
  }

  const shipping = subtotal > 999 || subtotal === 0 ? 0 : 150;
  const grandTotal = Math.max(0, subtotal - discount + shipping);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalCount,
        subtotal,
        discount,
        shipping,
        grandTotal,
        appliedCoupon,
        toastMessage,
        isInCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        showToast
      }}
    >
      {children}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#171717] text-white px-5 py-3 rounded-md shadow-2xl border border-[#C8A97E] flex items-center gap-3 text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-[#C8A97E]"></span>
          <span>{toastMessage}</span>
        </div>
      )}
    </CartContext.Provider>
  );
}

export default CartContext;
