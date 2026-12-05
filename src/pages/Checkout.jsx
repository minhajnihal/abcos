import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiCheckCircle, FiShield, FiCreditCard, FiTruck } from "react-icons/fi";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import { formatPrice } from "../utils/formatPrice";
import { FALLBACK_BAG_IMAGE, handleImageError } from "../utils/imageFallback";

function Checkout() {
  const { cartItems, subtotal, discount, shipping, grandTotal, clearCart } = useCart();
  const { user, addOrder } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    street: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    expiry: "",
    cvv: ""
  });
  const [upiId, setUpiId] = useState("");

  if (cartItems.length === 0) {
    return (
      <div className="bg-[#FAF8F5] min-h-[500px] flex items-center justify-center py-20">
        <div className="container max-w-md text-center bg-white p-10 rounded-xs border border-[#E7DED2]">
          <h2 className="text-2xl font-extrabold text-[#171717]">No Items to Checkout</h2>
          <p className="text-xs text-[#77716A] mt-2">
            Add bags to your shopping cart before proceeding to checkout.
          </p>
          <Link
            to="/products"
            className="inline-block mt-6 primary-btn text-xs font-bold uppercase"
          >
            Explore Bags
          </Link>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    const last4 = cardDetails.cardNumber.replace(/\D/g, "").slice(-4);
    const orderPayload = {
      items: cartItems.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        color: item.selectedColor,
        image: (item.product.images && item.product.images[0]) || ""
      })),
      shippingAddress: formData,
      paymentMethod:
        paymentMethod === "card"
          ? `Card${last4 ? ` ending in ${last4}` : ""}`
          : paymentMethod === "upi"
          ? `UPI (${upiId})`
          : "Cash on Delivery",
      subtotal,
      discount,
      shipping,
      total: grandTotal
    };

    const newOrder = addOrder(orderPayload);
    clearCart();
    navigate("/orders", { state: { justOrderedId: newOrder.id } });
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-12">
      <div className="container">
        <h1 className="text-3xl font-extrabold text-[#171717] mb-8">Checkout</h1>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* FORM FIELDS */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white p-6 sm:p-8 rounded-xs border border-[#E7DED2] shadow-xs">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#171717] pb-3 border-b border-[#E7DED2] mb-6 flex items-center gap-2">
                <FiTruck className="text-[#C8A97E]" size={18} />
                <span>1. Shipping Address</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-[#171717] mb-1">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="border border-[#E7DED2] p-2.5 rounded-xs w-full outline-none focus:border-[#C8A97E]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#171717] mb-1">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="border border-[#E7DED2] p-2.5 rounded-xs w-full outline-none focus:border-[#C8A97E]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-[#171717] mb-1">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="border border-[#E7DED2] p-2.5 rounded-xs w-full outline-none focus:border-[#C8A97E]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-[#171717] mb-1">Street Address</label>
                  <input
                    type="text"
                    name="street"
                    required
                    value={formData.street}
                    onChange={handleChange}
                    placeholder="House / Flat, Street Name"
                    className="border border-[#E7DED2] p-2.5 rounded-xs w-full outline-none focus:border-[#C8A97E]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#171717] mb-1">City</label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="City"
                    className="border border-[#E7DED2] p-2.5 rounded-xs w-full outline-none focus:border-[#C8A97E]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#171717] mb-1">State</label>
                  <input
                    type="text"
                    name="state"
                    required
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="State"
                    className="border border-[#E7DED2] p-2.5 rounded-xs w-full outline-none focus:border-[#C8A97E]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#171717] mb-1">PIN Code</label>
                  <input
                    type="text"
                    name="pincode"
                    required
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="400001"
                    className="border border-[#E7DED2] p-2.5 rounded-xs w-full outline-none focus:border-[#C8A97E]"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-xs border border-[#E7DED2] shadow-xs">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#171717] pb-3 border-b border-[#E7DED2] mb-6 flex items-center gap-2">
                <FiCreditCard className="text-[#C8A97E]" size={18} />
                <span>2. Payment Method</span>
              </h2>

              <div className="space-y-3">
                <label
                  className={`block border p-4 rounded-xs cursor-pointer transition ${
                    paymentMethod === "card"
                      ? "border-[#C8A97E] bg-[#F5F0E8]/40"
                      : "border-[#E7DED2] hover:border-[#C8A97E]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "card"}
                      onChange={() => setPaymentMethod("card")}
                      className="w-auto accent-[#C8A97E]"
                    />
                    <span className="text-xs font-bold text-[#171717]">
                      Credit / Debit Card
                    </span>
                  </div>

                  {paymentMethod === "card" && (
                    <div className="mt-4 pt-4 border-t border-[#E7DED2] grid grid-cols-2 gap-3 text-xs">
                      <div className="col-span-2">
                        <label className="block text-gray-500 mb-1">Card Number</label>
                        <input
                          type="text"
                          required
                          value={cardDetails.cardNumber}
                          onChange={(e) =>
                            setCardDetails({ ...cardDetails, cardNumber: e.target.value })
                          }
                          placeholder="1234 5678 9012 3456"
                          className="border border-[#E7DED2] p-2 rounded-xs w-full bg-white outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-500 mb-1">Expiry Date</label>
                        <input
                          type="text"
                          required
                          value={cardDetails.expiry}
                          onChange={(e) =>
                            setCardDetails({ ...cardDetails, expiry: e.target.value })
                          }
                          placeholder="MM/YY"
                          className="border border-[#E7DED2] p-2 rounded-xs w-full bg-white outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-500 mb-1">CVV</label>
                        <input
                          type="password"
                          required
                          value={cardDetails.cvv}
                          onChange={(e) =>
                            setCardDetails({ ...cardDetails, cvv: e.target.value })
                          }
                          placeholder="CVV"
                          className="border border-[#E7DED2] p-2 rounded-xs w-full bg-white outline-none"
                        />
                      </div>
                    </div>
                  )}
                </label>

                <label
                  className={`block border p-4 rounded-xs cursor-pointer transition ${
                    paymentMethod === "upi"
                      ? "border-[#C8A97E] bg-[#F5F0E8]/40"
                      : "border-[#E7DED2] hover:border-[#C8A97E]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "upi"}
                      onChange={() => setPaymentMethod("upi")}
                      className="w-auto accent-[#C8A97E]"
                    />
                    <span className="text-xs font-bold text-[#171717]">UPI</span>
                  </div>

                  {paymentMethod === "upi" && (
                    <div className="mt-3 pt-3 border-t border-[#E7DED2] text-xs">
                      <label className="block text-gray-500 mb-1">UPI ID</label>
                      <input
                        type="text"
                        required
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@upi"
                        className="border border-[#E7DED2] p-2 rounded-xs w-full bg-white outline-none"
                      />
                    </div>
                  )}
                </label>

                <label
                  className={`block border p-4 rounded-xs cursor-pointer transition ${
                    paymentMethod === "cod"
                      ? "border-[#C8A97E] bg-[#F5F0E8]/40"
                      : "border-[#E7DED2] hover:border-[#C8A97E]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                      className="w-auto accent-[#C8A97E]"
                    />
                    <span className="text-xs font-bold text-[#171717]">Cash on Delivery</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* ORDER SUMMARY */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-xs border border-[#E7DED2] shadow-xs h-fit">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#171717] pb-3 border-b border-[#E7DED2] mb-4">
              Order Summary ({cartItems.length})
            </h2>

            <div className="divide-y divide-[#E7DED2] max-h-72 overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div key={item.key} className="py-3 flex items-center gap-3 text-xs">
                  <img
                    src={(item.product.images && item.product.images[0]) || FALLBACK_BAG_IMAGE}
                    alt={item.product.name}
                    onError={handleImageError}
                    className="w-12 h-14 object-cover rounded-xs border border-[#E7DED2] shrink-0"
                  />
                  <div className="flex-1 truncate">
                    <p className="font-bold text-[#171717] truncate">{item.product.name}</p>
                    <p className="text-[11px] text-gray-500">
                      Color: {item.selectedColor} • Qty: {item.quantity}
                    </p>
                  </div>
                  <span className="font-semibold text-[#171717]">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E7DED2] space-y-2.5 text-xs">
              <div className="flex justify-between text-[#77716A]">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#26734D]">
                  <span>Discount</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#77716A]">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#171717] pt-3 border-t border-[#E7DED2]">
                <span>Total</span>
                <span>{formatPrice(grandTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-6 bg-[#C8A97E] text-[#171717] py-4 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-[#171717] hover:text-white transition shadow-md flex items-center justify-center gap-2"
            >
              <FiCheckCircle size={16} />
              <span>Place Order ({formatPrice(grandTotal)})</span>
            </button>

            <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-[#77716A]">
              <FiShield className="text-[#C8A97E]" />
              <span>Secure Checkout</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Checkout;
