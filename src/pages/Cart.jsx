import { Link, useNavigate } from "react-router-dom";
import { FiTrash2, FiShoppingBag, FiArrowRight, FiShield, FiTag } from "react-icons/fi";
import { useState } from "react";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/formatPrice";
import { FALLBACK_BAG_IMAGE, handleImageError } from "../utils/imageFallback";

function Cart() {
  const {
    cartItems,
    totalCount,
    subtotal,
    discount,
    shipping,
    grandTotal,
    appliedCoupon,
    updateQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon
  } = useCart();

  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState("");
  const navigate = useNavigate();

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError("");
    const res = applyCoupon(couponCode);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponCode("");
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="bg-[#FAF8F5] min-h-[600px] flex items-center justify-center py-20">
        <div className="container max-w-md text-center bg-white p-10 rounded-xs border border-[#E7DED2] shadow-xs">
          <div className="w-16 h-16 bg-[#F5F0E8] rounded-full flex items-center justify-center mx-auto mb-4 text-[#C8A97E]">
            <FiShoppingBag size={28} />
          </div>
          <h2 className="text-2xl font-extrabold text-[#171717]">Your Bag Is Empty</h2>
          <p className="text-xs text-[#77716A] mt-2 leading-relaxed">
            Your shopping bag awaits your selection of fine Italian leather craftsmanship.
          </p>
          <Link
            to="/products"
            className="inline-block mt-6 bg-[#171717] text-[#C8A97E] px-8 py-3.5 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-[#C8A97E] hover:text-[#171717] transition"
          >
            Explore The Collection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-12">
      <div className="container">
        <div className="flex items-center justify-between pb-6 border-b border-[#E7DED2] mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-[#171717]">Shopping Bag</h1>
            <p className="text-xs text-[#77716A] mt-1">
              You have {totalCount} luxury {totalCount === 1 ? "item" : "items"} in your bag
            </p>
          </div>
          <Link
            to="/products"
            className="text-xs font-bold uppercase tracking-wider text-[#A8875F] hover:underline"
          >
            Continue Shopping
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* ITEMS LIST (8 COLS) */}
          <div className="lg:col-span-8 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.key}
                className="bg-white p-5 rounded-xs border border-[#E7DED2] flex flex-col sm:flex-row items-center gap-5 shadow-xs"
              >
                {/* Image */}
                <Link
                  to={`/product/${item.product.id}`}
                  className="w-24 h-28 bg-[#FAF8F5] rounded-xs overflow-hidden shrink-0 border border-[#E7DED2]"
                >
                  <img
                    src={
                      (item.product.images && item.product.images[0]) ||
                      FALLBACK_BAG_IMAGE
                    }
                    alt={item.product.name}
                    onError={handleImageError}
                    className="w-full h-full object-cover"
                  />
                </Link>

                {/* Details */}
                <div className="flex-1 text-center sm:text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#A8875F]">
                    {item.product.category} • {item.product.subCategory}
                  </span>
                  <Link
                    to={`/product/${item.product.id}`}
                    className="block font-bold text-sm text-[#171717] hover:text-[#C8A97E] transition mt-0.5"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-xs text-[#77716A] mt-1">
                    Color: <span className="font-semibold text-[#171717]">{item.selectedColor}</span>
                  </p>
                  <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                    <span className="font-bold text-sm text-[#171717]">
                      {formatPrice(item.product.price)}
                    </span>
                    {item.product.originalPrice && (
                      <span className="text-xs text-[#77716A] line-through">
                        {formatPrice(item.product.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center border border-[#E7DED2] rounded-xs bg-[#FAF8F5]">
                  <button
                    onClick={() => updateQuantity(item.key, item.quantity - 1)}
                    className="px-3 py-1 text-xs hover:bg-[#E7DED2] transition"
                  >
                    -
                  </button>
                  <span className="px-3 py-1 text-xs font-bold text-[#171717]">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.key, item.quantity + 1)}
                    className="px-3 py-1 text-xs hover:bg-[#E7DED2] transition"
                  >
                    +
                  </button>
                </div>

                {/* Subtotal & Remove */}
                <div className="text-right flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-[#E7DED2]">
                  <span className="font-extrabold text-sm text-[#171717]">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.key)}
                    className="text-gray-400 hover:text-red-600 p-1.5 transition"
                    title="Remove item"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>
            ))}

            {/* TRUST BADGE */}
            <div className="bg-[#FAF8F5] border border-[#E7DED2] p-4 rounded-xs flex items-center gap-3 text-xs text-[#77716A]">
              <FiShield className="text-[#C8A97E] shrink-0" size={20} />
              <span>
                All purchases include complimentary insured express delivery, tamper-evident security seal, and a 30-day return window.
              </span>
            </div>
          </div>

          {/* ORDER SUMMARY (4 COLS) */}
          <div className="lg:col-span-4 bg-white p-6 rounded-xs border border-[#E7DED2] shadow-xs">
            <h2 className="text-base font-bold uppercase tracking-wider text-[#171717] pb-4 border-b border-[#E7DED2]">
              Order Summary
            </h2>

            {/* Price Details */}
            <div className="py-4 space-y-3 text-xs border-b border-[#E7DED2]">
              <div className="flex justify-between text-[#77716A]">
                <span>Bag Subtotal</span>
                <span className="font-semibold text-[#171717]">{formatPrice(subtotal)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-[#26734D]">
                  <span className="flex items-center gap-1">
                    <FiTag size={12} /> Discount ({appliedCoupon?.code})
                  </span>
                  <span className="font-semibold">-{formatPrice(discount)}</span>
                </div>
              )}

              <div className="flex justify-between text-[#77716A]">
                <span>Express White-Glove Shipping</span>
                <span className="font-semibold text-[#26734D]">
                  {shipping === 0 ? "Complimentary" : formatPrice(shipping)}
                </span>
              </div>

              <div className="flex justify-between text-[#77716A]">
                <span>Bespoke Magnetic Box & Velvet Dustbag</span>
                <span className="font-semibold text-[#26734D]">Complimentary</span>
              </div>
            </div>

            {/* Total */}
            <div className="flex justify-between items-baseline py-4 border-b border-[#E7DED2]">
              <span className="text-sm font-bold uppercase tracking-wider text-[#171717]">
                Grand Total
              </span>
              <span className="text-2xl font-extrabold text-[#171717]">
                {formatPrice(grandTotal)}
              </span>
            </div>

            {/* PROMO CODE */}
            <div className="mt-5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#77716A] mb-2">
                Promotional Voucher
              </label>

              {appliedCoupon ? (
                <div className="flex items-center justify-between p-2.5 bg-[#F5F0E8] border border-[#C8A97E] rounded-xs text-xs">
                  <div>
                    <span className="font-bold text-[#171717]">{appliedCoupon.code}</span>
                    <p className="text-[10px] text-[#77716A]">{appliedCoupon.description}</p>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs text-red-500 hover:underline font-semibold"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Try WELCOME10 or ABCOS500"
                    className="flex-1 text-xs px-3 py-2 bg-[#FAF8F5] border border-[#E7DED2] rounded-xs uppercase outline-none focus:border-[#C8A97E]"
                  />
                  <button
                    type="submit"
                    className="bg-[#171717] text-white px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-[#C8A97E] hover:text-[#171717] transition"
                  >
                    Apply
                  </button>
                </form>
              )}

              {couponError && (
                <p className="text-[11px] text-red-500 mt-1">{couponError}</p>
              )}
            </div>

            {/* CHECKOUT BUTTON */}
            <button
              onClick={() => navigate("/checkout")}
              className="w-full mt-6 bg-[#C8A97E] text-[#171717] py-3.5 px-6 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-[#171717] hover:text-white transition flex items-center justify-center gap-2 shadow-md"
            >
              <span>Proceed to Checkout</span>
              <FiArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
