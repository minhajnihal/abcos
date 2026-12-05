import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiPackage,
  FiCheckCircle,
  FiClock,
  FiArrowRight,
  FiStar,
  FiEdit3
} from "react-icons/fi";
import { useAuth } from "../hooks/useAuth";
import { useReviews } from "../hooks/useReviews";
import { formatPrice } from "../utils/formatPrice";
import { handleImageError } from "../utils/imageFallback";
import ReviewForm from "../components/ReviewForm";

function Orders() {
  const { orders, user } = useAuth();
  const { getUserReviewForProduct, submitReview } = useReviews();
  const location = useLocation();
  const justOrderedId = location.state?.justOrderedId || null;

  const [openForms, setOpenForms] = useState(() => {
    if (!justOrderedId || !orders) return {};
    const newOrder = orders.find((o) => o.id === justOrderedId);
    if (!newOrder?.items) return {};
    const initial = {};
    newOrder.items.forEach((item) => {
      initial[`${newOrder.id}-${item.productId}`] = true;
    });
    return initial;
  });

  const toggleForm = (key) => {
    setOpenForms((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (!orders || orders.length === 0) {
    return (
      <div className="bg-[#FAF8F5] min-h-[500px] flex items-center justify-center py-20">
        <div className="container max-w-md text-center bg-white p-10 rounded-xs border border-[#E7DED2] shadow-xs">
          <div className="w-16 h-16 bg-[#F5F0E8] rounded-full flex items-center justify-center mx-auto mb-4 text-[#C8A97E]">
            <FiPackage size={28} />
          </div>
          <h2 className="text-2xl font-extrabold text-[#171717]">No Orders Yet</h2>
          <p className="text-xs text-[#77716A] mt-2">
            You haven&apos;t placed any orders yet. Explore our collection to get started.
          </p>
          <Link
            to="/products"
            className="inline-block mt-6 bg-[#171717] text-[#C8A97E] px-8 py-3 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-[#C8A97E] hover:text-[#171717] transition"
          >
            Shop Bags
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-12">
      <div className="container max-w-4xl">
        <div className="flex items-center justify-between pb-6 border-b border-[#E7DED2] mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-[#171717]">My Orders</h1>
            <p className="text-xs text-[#77716A] mt-1">
              Track your purchases and rate or review the products you bought
            </p>
          </div>
          <Link
            to="/products"
            className="text-xs font-bold uppercase tracking-wider text-[#A8875F] hover:underline"
          >
            Continue Shopping
          </Link>
        </div>

        {justOrderedId && (
          <div className="mb-8 p-4 sm:p-5 bg-white border border-[#C8A97E] rounded-xs shadow-xs flex items-start gap-3">
            <FiCheckCircle size={20} className="text-[#26734D] shrink-0 mt-0.5" />
            <div className="text-xs">
              <p className="font-bold text-sm text-[#171717]">
                Thank you! Order {justOrderedId} has been placed.
              </p>
              <p className="text-[#77716A] mt-1">
                Please take a moment to rate and write a review for your purchased item(s) below.
              </p>
            </div>
          </div>
        )}

        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-xs border border-[#E7DED2] shadow-xs overflow-hidden"
            >
              <div className="bg-[#FAF8F5] p-5 border-b border-[#E7DED2] flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-6">
                  <div>
                    <span className="text-[#77716A] block text-[10px] uppercase font-bold">Order ID</span>
                    <span className="font-extrabold text-[#171717]">{order.id}</span>
                  </div>
                  <div>
                    <span className="text-[#77716A] block text-[10px] uppercase font-bold">Date</span>
                    <span className="font-semibold text-[#171717]">{order.date}</span>
                  </div>
                  <div>
                    <span className="text-[#77716A] block text-[10px] uppercase font-bold">Total</span>
                    <span className="font-bold text-[#171717]">{formatPrice(order.total)}</span>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    order.status === "Delivered"
                      ? "bg-[#26734D]/10 text-[#26734D]"
                      : "bg-[#C8A97E]/20 text-[#8F7047]"
                  }`}
                >
                  {order.status === "Delivered" ? <FiCheckCircle size={13} /> : <FiClock size={13} />}
                  {order.status}
                </span>
              </div>

              <div className="p-6 divide-y divide-[#E7DED2]">
                {order.items &&
                  order.items.map((item, idx) => {
                    const formKey = `${order.id}-${item.productId}`;
                    const existingReview = getUserReviewForProduct(
                      item.productId,
                      order.id
                    );
                    const isFormOpen = !!openForms[formKey];

                    return (
                      <div key={idx} className="py-4 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-center gap-4">
                          {item.image && (
                            <img
                              src={item.image}
                              alt={item.name}
                              onError={handleImageError}
                              className="w-16 h-18 object-cover rounded-xs border border-[#E7DED2] shrink-0"
                            />
                          )}
                          <div className="flex-1 min-w-[180px] text-xs">
                            <h4 className="font-bold text-sm text-[#171717]">{item.name}</h4>
                            <p className="text-gray-500 mt-0.5">
                              Color: <span className="text-[#171717] font-medium">{item.color}</span> • Qty: {item.quantity}
                            </p>
                            <p className="font-semibold text-[#171717] mt-1">
                              {formatPrice(item.price)}
                            </p>

                            {existingReview && !isFormOpen && (
                              <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px]">
                                <div className="flex items-center text-[#C8A97E]">
                                  {[...Array(5)].map((_, s) => (
                                    <FiStar
                                      key={s}
                                      size={12}
                                      className={
                                        s < existingReview.rating
                                          ? "fill-[#C8A97E]"
                                          : "text-[#D4C8B8]"
                                      }
                                    />
                                  ))}
                                </div>
                                <span className="font-semibold text-[#171717]">
                                  {existingReview.title || `Rated ${existingReview.rating}/5`}
                                </span>
                                {existingReview.comment && (
                                  <span className="text-[#77716A] line-clamp-1">
                                    — &ldquo;{existingReview.comment}&rdquo;
                                  </span>
                                )}
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <button
                              type="button"
                              onClick={() => toggleForm(formKey)}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded-xs border transition ${
                                existingReview
                                  ? "border-[#E7DED2] text-[#171717] hover:border-[#C8A97E]"
                                  : "bg-[#171717] border-[#171717] text-[#C8A97E] hover:bg-[#C8A97E] hover:text-[#171717] hover:border-[#C8A97E]"
                              }`}
                            >
                              {existingReview ? (
                                <>
                                  <FiEdit3 size={12} />
                                  <span>{isFormOpen ? "Close" : "Edit Review"}</span>
                                </>
                              ) : (
                                <>
                                  <FiStar size={12} />
                                  <span>{isFormOpen ? "Close" : "Rate & Review"}</span>
                                </>
                              )}
                            </button>

                            <Link
                              to={`/product/${item.productId}`}
                              className="text-xs font-bold uppercase tracking-wider text-[#A8875F] hover:underline flex items-center gap-1"
                            >
                              View Item <FiArrowRight size={12} />
                            </Link>
                          </div>
                        </div>

                        {isFormOpen && (
                          <ReviewForm
                            key={`${formKey}-${existingReview?.id || "new"}`}
                            compact
                            productName={item.name}
                            initialReview={existingReview}
                            onCancel={() => toggleForm(formKey)}
                            onSubmit={({ rating, title, comment }) => {
                              const res = submitReview({
                                productId: item.productId,
                                orderId: order.id,
                                authorName:
                                  order.shippingAddress?.fullName ||
                                  user?.name ||
                                  "Verified Customer",
                                authorEmail:
                                  order.shippingAddress?.email || user?.email || "",
                                rating,
                                title,
                                comment
                              });
                              if (res.success) {
                                setOpenForms((prev) => ({ ...prev, [formKey]: false }));
                              }
                              return res;
                            }}
                          />
                        )}
                      </div>
                    );
                  })}
              </div>

              <div className="bg-[#FCFBF9] p-4 border-t border-[#E7DED2] flex flex-wrap justify-between text-[11px] text-[#77716A]">
                <div>
                  <strong>Delivery to:</strong> {order.shippingAddress?.fullName},{" "}
                  {order.shippingAddress?.street}, {order.shippingAddress?.city}
                </div>
                <div>
                  <strong>Payment:</strong> {order.paymentMethod}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Orders;
