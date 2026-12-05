import { useState } from "react";
import { Link } from "react-router-dom";
import { FiHeart, FiShoppingBag, FiStar, FiEye, FiCheck } from "react-icons/fi";
import { useWishlist } from "../hooks/useWishlist";
import { useCart } from "../hooks/useCart";
import { useReviews } from "../hooks/useReviews";
import { formatPrice } from "../utils/formatPrice";
import { FALLBACK_BAG_IMAGE, handleImageError } from "../utils/imageFallback";

const COLOR_MAP = {
  "Midnight Black": "#121212",
  "Classic Black": "#151515",
  "Onyx Black": "#0F0F0F",
  "Matte Black": "#202020",
  "Cognac Brown": "#8B4513",
  "Charcoal Grey": "#36454F",
  "Espresso": "#3D2314",
  "Honey Tan": "#C68B59",
  "Olive Green": "#556B2F",
  "Burgundy Red": "#800020",
  "Desert Sand": "#EDC9AF",
  "Navy Blue": "#000080",
  "Camel": "#C19A6B",
  "Saddle Brown": "#8B4513",
  "Off-White": "#F8F8F6",
  "Champagne Gold": "#F7E7CE",
  "Blush Pink": "#FFD1DC",
  "Forest Green": "#228B22",
  "Dark Chocolate": "#2B1700",
  "Gunmetal Grey": "#2A3439",
  "Oxblood": "#4A0E17"
};

function ProductCard({ product, onQuickView }) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart, isInCart } = useCart();
  const { getRatingStats } = useReviews();
  const [selectedColor, setSelectedColor] = useState(
    product?.colors ? product.colors[0] : "Standard"
  );
  const [isHovered, setIsHovered] = useState(false);

  if (!product) return null;

  const { averageRating } = getRatingStats(product);

  const inWishlist = isInWishlist(product.id);
  const inCart = isInCart(product.id, selectedColor);
  const primaryImage =
    (product.images && product.images[0]) || FALLBACK_BAG_IMAGE;
  const secondaryImage =
    (product.images && product.images[1]) || primaryImage;

  return (
    <div
      className="group relative bg-white border border-[#E8E0D5] rounded-xs overflow-hidden flex flex-col transition-all duration-500 hover:shadow-[0_15px_40px_-10px_rgba(200,169,126,0.3)] hover:border-[#C8A97E] hover:-translate-y-1 select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* BADGES */}
      <div className="absolute top-3 left-3 z-20 flex flex-col gap-1.5 pointer-events-none">
        {product.discountPercent > 0 && (
          <span className="bg-[#121212] text-[#C8A97E] text-[10px] font-bold px-2.5 py-0.5 tracking-wider uppercase rounded-xs border border-[#C8A97E]/30 shadow-md">
            {product.discountPercent}% OFF
          </span>
        )}
        {product.isNew && (
          <span className="bg-[#C8A97E] text-[#121212] text-[10px] font-extrabold px-2 py-0.5 tracking-wider uppercase rounded-xs shadow-md">
            NEW ATELIER
          </span>
        )}
      </div>

      {/* WISHLIST BUTTON */}
      <button
        onClick={() => toggleWishlist(product)}
        aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
        className={`absolute top-3 right-3 z-20 p-2.5 rounded-full transition-all duration-300 ${
          inWishlist
            ? "bg-[#121212] text-[#C8A97E] shadow-lg scale-110 border border-[#C8A97E]"
            : "bg-white/90 text-[#292929] hover:bg-[#121212] hover:text-[#C8A97E] shadow-sm backdrop-blur-xs"
        }`}
      >
        <FiHeart
          size={15}
          className={inWishlist ? "fill-[#C8A97E]" : ""}
        />
      </button>

      {/* IMAGE CONTAINER WITH GLOSSY SHIMMER & DUAL IMAGE HOVER SWAP */}
      <div className="relative block w-full h-[290px] bg-[#FAF8F5] overflow-hidden luxury-shimmer">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={isHovered ? secondaryImage : primaryImage}
            alt={product.name}
            onError={handleImageError}
            className="w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-108"
            loading="lazy"
          />
        </Link>

        {/* QUICK VIEW FLOATING ACTION BAR */}
        <div className="absolute bottom-3 inset-x-3 z-20 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          {onQuickView ? (
            <button
              onClick={() => onQuickView(product)}
              className="flex-1 bg-[#121212]/90 backdrop-blur-md text-white border border-[#C8A97E]/60 py-2.5 px-3 text-[11px] font-bold uppercase tracking-wider rounded-xs hover:bg-[#C8A97E] hover:text-[#121212] transition flex items-center justify-center gap-1.5 shadow-xl"
            >
              <FiEye size={13} />
              <span>Quick View</span>
            </button>
          ) : (
            <Link
              to={`/product/${product.id}`}
              className="flex-1 bg-[#121212]/90 backdrop-blur-md text-white border border-[#C8A97E]/60 py-2.5 px-3 text-[11px] font-bold uppercase tracking-wider rounded-xs hover:bg-[#C8A97E] hover:text-[#121212] transition flex items-center justify-center gap-1.5 shadow-xl text-center"
            >
              <FiEye size={13} />
              <span>Inspect</span>
            </Link>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product, 1, selectedColor);
            }}
            aria-label={inCart ? "Already in cart" : "Add to cart"}
            className={`p-2.5 rounded-xs transition shadow-xl ${
              inCart
                ? "bg-[#26734D] text-white"
                : "bg-[#C8A97E] text-[#121212] hover:bg-white hover:text-black"
            }`}
          >
            {inCart ? <FiCheck size={15} /> : <FiShoppingBag size={15} />}
          </button>
        </div>
      </div>

      {/* PRODUCT DETAILS */}
      <div className="p-4 flex flex-col flex-grow bg-white">
        {/* Category & SubCategory */}
        <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#A8875F] tracking-widest uppercase mb-1">
          <span>{product.category}</span>
          <span className="bg-[#FAF8F5] px-2 py-0.5 rounded-xs text-gray-500 font-sans font-medium">
            {product.subCategory}
          </span>
        </div>

        {/* Title */}
        <Link
          to={`/product/${product.id}`}
          className="font-bold text-sm text-[#121212] line-clamp-1 hover:text-[#C8A97E] transition-colors mt-0.5"
          title={product.name}
        >
          {product.name}
        </Link>

        {/* Material */}
        <p className="text-[11px] text-[#736E67] mt-1 line-clamp-1 font-light">
          {product.material}
        </p>

        {/* COLOR DOTS SELECTOR */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 mt-2.5">
            {product.colors.slice(0, 4).map((c) => {
              const bg = COLOR_MAP[c] || "#555";
              const isActive = selectedColor === c;
              return (
                <button
                  key={c}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedColor(c);
                  }}
                  className={`w-3.5 h-3.5 rounded-full transition-transform ${
                    isActive
                      ? "ring-2 ring-[#C8A97E] scale-125"
                      : "opacity-80 hover:scale-115"
                  }`}
                  style={{ backgroundColor: bg }}
                  title={c}
                />
              );
            })}
            {product.colors.length > 4 && (
              <span className="text-[9px] text-gray-400 font-mono">
                +{product.colors.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Price & Rating Bottom Strip */}
        <div className="mt-auto pt-3 flex items-baseline justify-between border-t border-[#E8E0D5]/70">
          <div className="flex items-baseline gap-1.5">
            <span className="font-extrabold text-sm text-[#121212]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-[#736E67] line-through font-normal">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center text-[#C8A97E] text-xs">
            <FiStar size={11} className="fill-[#C8A97E]" />
            <span className="ml-1 font-bold text-[#121212]">{averageRating}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
