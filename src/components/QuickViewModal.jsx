import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiX,
  FiShoppingBag,
  FiHeart,
  FiStar,
  FiCheck,
  FiShield,
  FiArrowRight
} from "react-icons/fi";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../hooks/useWishlist";
import { useReviews } from "../hooks/useReviews";
import { formatPrice } from "../utils/formatPrice";
import { FALLBACK_BAG_IMAGE, handleImageError } from "../utils/imageFallback";

function QuickViewModal({ product, onClose }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    () => (product?.colors && product.colors[0]) || "Standard"
  );
  const [quantity, setQuantity] = useState(1);
  const { addToCart, isInCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { getRatingStats } = useReviews();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!product) return null;

  const { averageRating, totalReviews } = getRatingStats(product);

  const inWishlist = isInWishlist(product.id);
  const inCart = isInCart(product.id, selectedColor);
  const images = product.images && product.images.length > 0
    ? product.images
    : [FALLBACK_BAG_IMAGE];

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* BACKDROP */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* MODAL DIALOG */}
      <div className="relative z-10 w-full max-w-4xl bg-[#141414] text-white rounded-xs border border-[#38332B] shadow-2xl overflow-hidden animate-slide-up">
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 text-white/80 hover:text-[#C8A97E] hover:bg-black transition border border-white/10"
          aria-label="Close modal"
        >
          <FiX size={18} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8">
          {/* LEFT: GALLERY */}
          <div className="flex flex-col gap-3">
            <div className="relative aspect-[4/3] bg-black rounded-xs overflow-hidden border border-[#2B2B2B]">
              <img
                src={images[selectedImage] || images[0]}
                alt={product.name}
                onError={handleImageError}
                className="w-full h-full object-cover transition-all duration-500"
              />
              {product.discountPercent > 0 && (
                <span className="absolute top-3 left-3 bg-[#C8A97E] text-[#121212] text-[10px] font-bold px-2.5 py-0.5 rounded-xs tracking-wider uppercase">
                  {product.discountPercent}% OFF
                </span>
              )}
            </div>

            {/* THUMBNAILS */}
            {images.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-14 h-14 rounded-xs overflow-hidden border transition shrink-0 ${
                      selectedImage === idx
                        ? "border-[#C8A97E] ring-1 ring-[#C8A97E]"
                        : "border-[#2A2A2A] opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt="Thumb"
                      onError={handleImageError}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: INFO & ACTIONS */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-[#C8A97E] font-mono tracking-widest uppercase mb-1">
                <span>{product.category} • {product.subCategory}</span>
                <span className="text-gray-400 text-[11px]">ID: #{product.id}</span>
              </div>

              <h3 className="text-2xl font-extrabold text-white tracking-tight">
                {product.name}
              </h3>

              <div className="flex items-center gap-2 mt-2 text-xs">
                <div className="flex items-center text-[#C8A97E]">
                  <FiStar size={13} className="fill-[#C8A97E]" />
                  <span className="ml-1 font-bold text-white">{averageRating}</span>
                </div>
                <span className="text-gray-400">({totalReviews} reviews)</span>
                <span className="text-[#26734D] font-medium flex items-center gap-1 ml-2">
                  <FiCheck size={12} /> In Atelier
                </span>
              </div>

              <div className="flex items-baseline gap-2.5 mt-4 pt-3 border-t border-[#262626]">
                <span className="text-2xl font-extrabold text-[#C8A97E]">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-gray-500 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-300 mt-3 line-clamp-3 leading-relaxed font-light">
                {product.description}
              </p>

              {/* COLOR SELECTION */}
              {product.colors && product.colors.length > 0 && (
                <div className="mt-4">
                  <span className="text-[11px] font-bold uppercase text-gray-400 block mb-1.5 font-mono">
                    Artisan Color: <span className="text-white font-normal">{selectedColor}</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.colors.map((c) => (
                      <button
                        key={c}
                        onClick={() => setSelectedColor(c)}
                        className={`px-2.5 py-1 text-xs rounded-xs border transition ${
                          selectedColor === c
                            ? "bg-[#C8A97E] text-[#121212] border-[#C8A97E] font-bold"
                            : "bg-[#1E1E1E] text-gray-300 border-[#333] hover:border-[#C8A97E]"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* QUANTITY & BUTTONS */}
            <div className="mt-6 pt-4 border-t border-[#262626]">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono uppercase text-gray-400">Qty</span>
                <div className="inline-flex items-center border border-[#333] bg-[#1E1E1E] rounded-xs text-xs">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-2.5 py-1 hover:bg-[#333]"
                  >
                    -
                  </button>
                  <span className="px-3 font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-2.5 py-1 hover:bg-[#333]"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider rounded-xs transition flex items-center justify-center gap-2 shadow-lg ${
                    inCart
                      ? "bg-[#26734D] text-white"
                      : "bg-[#C8A97E] text-[#121212] hover:bg-white"
                  }`}
                >
                  {inCart ? <FiCheck size={14} /> : <FiShoppingBag size={14} />}
                  <span>{inCart ? "Added to Cart" : "Add to Cart"}</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  aria-label="Toggle wishlist"
                  className={`p-3 rounded-xs border transition ${
                    inWishlist
                      ? "bg-[#242424] text-[#C8A97E] border-[#C8A97E]"
                      : "bg-[#1E1E1E] text-gray-400 border-[#333] hover:text-[#C8A97E] hover:border-[#C8A97E]"
                  }`}
                >
                  <FiHeart size={16} className={inWishlist ? "fill-[#C8A97E]" : ""} />
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] text-gray-400 pt-2">
                <span className="flex items-center gap-1.5">
                  <FiShield className="text-[#C8A97E]" /> Lifetime Stitching Warranty
                </span>
                <Link
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  className="text-[#C8A97E] hover:underline flex items-center gap-1 font-semibold"
                >
                  Full Specifications <FiArrowRight size={11} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuickViewModal;
