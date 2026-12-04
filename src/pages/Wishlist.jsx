import { Link } from "react-router-dom";
import { FiHeart, FiShoppingBag, FiTrash2 } from "react-icons/fi";
import { useWishlist } from "../hooks/useWishlist";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/formatPrice";
import { FALLBACK_BAG_IMAGE, handleImageError } from "../utils/imageFallback";

function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (product) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="bg-[#FAF8F5] min-h-[600px] flex items-center justify-center py-20">
        <div className="container max-w-md text-center bg-white p-10 rounded-xs border border-[#E7DED2] shadow-xs">
          <div className="w-16 h-16 bg-[#F5F0E8] rounded-full flex items-center justify-center mx-auto mb-4 text-[#C8A97E]">
            <FiHeart size={28} />
          </div>
          <h2 className="text-2xl font-extrabold text-[#171717]">Your Wishlist Is Empty</h2>
          <p className="text-xs text-[#77716A] mt-2 leading-relaxed">
            Curate your personal collection of desired luxury leather bags and accessories.
          </p>
          <Link
            to="/products"
            className="inline-block mt-6 bg-[#171717] text-[#C8A97E] px-8 py-3.5 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-[#C8A97E] hover:text-[#171717] transition"
          >
            Discover Collection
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
            <h1 className="text-3xl font-extrabold text-[#171717]">Saved Pieces</h1>
            <p className="text-xs text-[#77716A] mt-1">
              {wishlistItems.length} {wishlistItems.length === 1 ? "design" : "designs"} in your private wishlist
            </p>
          </div>
          <Link
            to="/products"
            className="text-xs font-bold uppercase tracking-wider text-[#A8875F] hover:underline"
          >
            Add More Pieces
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlistItems.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xs border border-[#E7DED2] overflow-hidden flex flex-col shadow-xs"
            >
              {/* Image */}
              <Link
                to={`/product/${product.id}`}
                className="relative block h-64 bg-[#FAF8F5] overflow-hidden group"
              >
                <img
                  src={
                    (product.images && product.images[0]) ||
                    FALLBACK_BAG_IMAGE
                  }
                  alt={product.name}
                  onError={handleImageError}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </Link>

              {/* Details */}
              <div className="p-4 flex flex-col flex-grow">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A8875F]">
                  {product.category} • {product.subCategory}
                </span>

                <Link
                  to={`/product/${product.id}`}
                  className="font-bold text-sm text-[#171717] hover:text-[#C8A97E] transition mt-1 line-clamp-1"
                >
                  {product.name}
                </Link>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-extrabold text-sm text-[#171717]">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xs text-[#77716A] line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                <div className="mt-auto pt-4 flex gap-2">
                  <button
                    onClick={() => handleMoveToCart(product)}
                    className="flex-1 bg-[#171717] text-white py-2 px-3 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-[#C8A97E] hover:text-[#171717] transition flex items-center justify-center gap-1.5"
                  >
                    <FiShoppingBag size={14} /> Move to Bag
                  </button>
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="p-2 border border-[#E7DED2] rounded-xs text-gray-400 hover:text-red-600 transition"
                    title="Remove"
                  >
                    <FiTrash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Wishlist;
