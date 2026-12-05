import { useState, useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  FiHeart,
  FiShoppingBag,
  FiStar,
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiCheck
} from "react-icons/fi";
import { getProductById, getProducts } from "../services/productService";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../hooks/useWishlist";
import { useAuth } from "../hooks/useAuth";
import { useReviews } from "../hooks/useReviews";
import { formatPrice } from "../utils/formatPrice";
import { FALLBACK_BAG_IMAGE, handleImageError } from "../utils/imageFallback";
import ProductCard from "../components/ProductCard";
import Loader from "../components/loader";
import ReviewForm from "../components/ReviewForm";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("specs");

  const { addToCart, isInCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { user, orders } = useAuth();
  const {
    getProductReviews,
    getUserReviewForProduct,
    submitReview,
    getRatingStats
  } = useReviews();
  const tabsRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    window.scrollTo({ top: 0, behavior: "smooth" });

    getProductById(id).then((data) => {
      if (mounted && data) {
        setProduct(data);
        setSelectedImage(0);
        setSelectedColor(data.colors ? data.colors[0] : "Standard");
        setQuantity(1);

        getProducts({ category: data.category }).then((all) => {
          if (mounted) {
            const others = all.filter((p) => p.id !== data.id).slice(0, 4);
            setRelatedProducts(others);
            setLoading(false);
          }
        });
      } else if (mounted) {
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="bg-[#FAF8F5] min-h-[600px] flex items-center justify-center">
        <Loader message="Loading luxury piece details..." />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-24 text-center">
        <h2 className="text-2xl font-bold text-[#171717]">Piece Not Found</h2>
        <p className="text-xs text-[#77716A] mt-2">
          The bag you are seeking may have been retired or is currently unavailable.
        </p>
        <Link to="/products" className="inline-block mt-6 primary-btn text-xs font-bold uppercase">
          Back to Collection
        </Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const inCart = isInCart(product.id, selectedColor);
  const { averageRating, totalReviews } = getRatingStats(product);
  const customerReviews = getProductReviews(product.id);
  const purchasedOrder = orders.find((o) =>
    o.items?.some((item) => Number(item.productId) === Number(product.id))
  );
  const hasPurchased = !!purchasedOrder;
  const userReview = purchasedOrder
    ? getUserReviewForProduct(product.id, purchasedOrder.id) ||
      getUserReviewForProduct(product.id)
    : null;
  const images = product.images && product.images.length > 0
    ? product.images
    : [FALLBACK_BAG_IMAGE];

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
  };

  const handleBuyNow = () => {
    if (!inCart) {
      addToCart(product, quantity, selectedColor);
    }
    navigate("/checkout");
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-10">
      <div className="container">
        {/* BREADCRUMB */}
        <div className="flex items-center gap-2 text-xs text-[#77716A] mb-8">
          <Link to="/" className="hover:text-[#171717]">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-[#171717]">Catalog</Link>
          <span>/</span>
          <Link
            to={`/category/${product.category.toLowerCase()}`}
            className="hover:text-[#171717]"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[#171717] font-semibold truncate max-w-[200px]">
            {product.name}
          </span>
        </div>

        {/* MAIN PRODUCT DETAIL GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white p-6 sm:p-10 rounded-xs border border-[#E7DED2] shadow-xs">
          {/* IMAGE GALLERY (7 COLS) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* MAIN IMAGE */}
            <div className="relative aspect-[4/3] sm:aspect-[16/11] bg-[#FAF8F5] rounded-xs overflow-hidden border border-[#E7DED2]">
              <img
                src={images[selectedImage] || images[0]}
                alt={product.name}
                onError={handleImageError}
                className="w-full h-full object-cover object-center transition-all duration-300"
              />

              {product.discountPercent > 0 && (
                <span className="absolute top-4 left-4 bg-[#171717] text-[#C8A97E] text-xs font-bold px-3 py-1 rounded-xs tracking-wider uppercase">
                  {product.discountPercent}% OFF
                </span>
              )}
            </div>

            {/* THUMBNAIL SELECTOR */}
            {images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-20 h-20 rounded-xs overflow-hidden border-2 transition shrink-0 ${
                      selectedImage === idx
                        ? "border-[#C8A97E] ring-2 ring-[#C8A97E]/30"
                        : "border-[#E7DED2] opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      onError={handleImageError}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* PRODUCT INFO & PURCHASE CONTROLS (5 COLS) */}
          <div className="lg:col-span-5 flex flex-col">
            {/* Category & SubCategory */}
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] text-[#A8875F]">
              <span>{product.category}</span>
              <span>•</span>
              <span>{product.subCategory}</span>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#171717] mt-2 tracking-tight">
              {product.name}
            </h1>

            {/* Rating & Reviews */}
            <div className="flex flex-wrap items-center gap-3 mt-3">
              <div className="flex items-center text-[#C8A97E] text-sm">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    size={14}
                    className={
                      i < Math.floor(averageRating)
                        ? "fill-[#C8A97E]"
                        : "text-[#E7DED2]"
                    }
                  />
                ))}
                <span className="ml-2 font-bold text-[#171717] text-xs">
                  {averageRating}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("reviews");
                  tabsRef.current?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-xs text-[#77716A] hover:text-[#171717] hover:underline"
              >
                ({totalReviews} verified reviews)
              </button>
              <span className="text-xs text-[#26734D] font-semibold flex items-center gap-1">
                <FiCheck size={13} /> In Stock
              </span>
              {hasPurchased && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("reviews");
                    tabsRef.current?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-xs font-bold text-[#A8875F] hover:underline"
                >
                  {userReview ? "Edit your review" : "Rate this product"}
                </button>
              )}
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mt-5 pt-4 border-t border-[#E7DED2]">
              <span className="text-3xl font-extrabold text-[#171717]">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-[#77716A] line-through font-normal">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              <span className="text-xs text-[#26734D] font-bold">
                Inclusive of all luxury taxes
              </span>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-[#77716A] mt-4 leading-relaxed font-light">
              {product.description}
            </p>

            {/* COLOR SELECTOR */}
            {product.colors && product.colors.length > 0 && (
              <div className="mt-6">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-2.5">
                  Artisan Color: <span className="font-normal text-[#77716A]">{selectedColor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-xs border transition ${
                        selectedColor === color
                          ? "bg-[#171717] text-[#C8A97E] border-[#171717]"
                          : "bg-[#FAF8F5] text-[#292929] border-[#E7DED2] hover:border-[#C8A97E]"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* QUANTITY & ACTIONS */}
            <div className="mt-6 pt-6 border-t border-[#E7DED2]">
              <div className="flex items-center gap-4 mb-4">
                <label className="text-xs font-bold uppercase tracking-wider text-[#171717]">
                  Quantity
                </label>
                <div className="inline-flex items-center border border-[#E7DED2] rounded-xs bg-[#FAF8F5]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1.5 text-xs hover:bg-[#E7DED2] transition"
                  >
                    -
                  </button>
                  <span className="px-4 py-1 text-xs font-bold text-[#171717]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1.5 text-xs hover:bg-[#E7DED2] transition"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-col sm:flex-row items-stretch gap-3">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`flex-1 py-3.5 px-6 text-xs font-bold uppercase tracking-wider rounded-xs transition flex items-center justify-center gap-2 ${
                    inCart
                      ? "bg-[#26734D] text-white"
                      : "bg-[#171717] text-white hover:bg-[#C8A97E] hover:text-[#171717]"
                  }`}
                >
                  {inCart ? <FiCheck size={16} /> : <FiShoppingBag size={16} />}
                  <span>{inCart ? "Added to Cart" : "Add to Cart"}</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  className="flex-1 bg-[#C8A97E] text-[#171717] py-3.5 px-6 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-white hover:text-[#171717] border border-[#C8A97E] transition text-center"
                >
                  Buy Now
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  aria-label="Wishlist toggle"
                  className={`p-3.5 border rounded-xs transition flex items-center justify-center ${
                    inWishlist
                      ? "bg-[#171717] text-[#C8A97E] border-[#171717]"
                      : "bg-[#FAF8F5] text-[#292929] border-[#E7DED2] hover:border-[#C8A97E]"
                  }`}
                  title={inWishlist ? "Remove from wishlist" : "Save to wishlist"}
                >
                  <FiHeart size={18} className={inWishlist ? "fill-[#C8A97E]" : ""} />
                </button>
              </div>
            </div>

            {/* TRUST GUARANTEES */}
            <div className="grid grid-cols-3 gap-2 mt-8 pt-6 border-t border-[#E7DED2] text-center">
              <div className="flex flex-col items-center">
                <FiTruck className="text-[#C8A97E] mb-1" size={18} />
                <span className="text-[10px] font-bold uppercase text-[#171717]">Complimentary</span>
                <span className="text-[10px] text-[#77716A]">Express Delivery</span>
              </div>
              <div className="flex flex-col items-center">
                <FiShield className="text-[#C8A97E] mb-1" size={18} />
                <span className="text-[10px] font-bold uppercase text-[#171717]">Lifetime</span>
                <span className="text-[10px] text-[#77716A]">Artisan Warranty</span>
              </div>
              <div className="flex flex-col items-center">
                <FiRefreshCw className="text-[#C8A97E] mb-1" size={18} />
                <span className="text-[10px] font-bold uppercase text-[#171717]">30 Days</span>
                <span className="text-[10px] text-[#77716A]">Seamless Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* DETAILS ACCORDION / TABS */}
        <div
          ref={tabsRef}
          className="mt-12 bg-white rounded-xs border border-[#E7DED2] p-8 shadow-xs"
        >
          <div className="flex items-center gap-6 border-b border-[#E7DED2] pb-3 text-xs font-bold uppercase tracking-wider">
            <button
              onClick={() => setActiveTab("specs")}
              className={`pb-3 -mb-3 transition ${
                activeTab === "specs"
                  ? "border-b-2 border-[#C8A97E] text-[#171717]"
                  : "text-[#77716A] hover:text-[#171717]"
              }`}
            >
              Specifications & Craft
            </button>
            <button
              onClick={() => setActiveTab("shipping")}
              className={`pb-3 -mb-3 transition ${
                activeTab === "shipping"
                  ? "border-b-2 border-[#C8A97E] text-[#171717]"
                  : "text-[#77716A] hover:text-[#171717]"
              }`}
            >
              Complimentary Delivery & Care
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`pb-3 -mb-3 transition ${
                activeTab === "reviews"
                  ? "border-b-2 border-[#C8A97E] text-[#171717]"
                  : "text-[#77716A] hover:text-[#171717]"
              }`}
            >
              Client Reviews ({totalReviews})
            </button>
          </div>

          <div className="pt-6">
            {activeTab === "specs" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed">
                <div>
                  <h4 className="font-bold text-[#171717] uppercase tracking-wider mb-3">
                    Craftsmanship & Materials
                  </h4>
                  <ul className="space-y-2 text-[#77716A]">
                    <li><strong>Primary Material:</strong> {product.material}</li>
                    <li><strong>Hardware:</strong> Solid hand-polished gold-tone brass fittings</li>
                    <li><strong>Lining:</strong> Premium herringbone cotton twill lining</li>
                    <li><strong>Stitching:</strong> Double-waxed German nylon cord with saddle-knot technique</li>
                    <li><strong>Closure:</strong> Heavy-duty YKK Excella luxury zipper system</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-[#171717] uppercase tracking-wider mb-3">
                    Dimensions & Capacity
                  </h4>
                  <ul className="space-y-2 text-[#77716A]">
                    <li><strong>Dimensions:</strong> {product.dimensions || "38cm (H) x 29cm (W) x 12cm (D)"}</li>
                    <li><strong>Weight:</strong> {product.weight || "0.85 kg"}</li>
                    <li><strong>Compartments:</strong> Dedicated padded sleeve, dual slip pockets, secure zip vault</li>
                    <li><strong>Origin:</strong> Handcrafted in Florence, Italy</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="space-y-4 text-xs text-[#77716A] leading-relaxed max-w-2xl">
                <p>
                  <strong>White-Glove Delivery:</strong> Every Abcos creation arrives nestled inside a velvet dust cover and a rigid magnetic presentation box. Complimentary express courier transit (2–4 business days) is included automatically.
                </p>
                <p>
                  <strong>Leather Care Protocol:</strong> Clean gently with a soft microfibre cloth. Condition every 6 months using natural beeswax or neutral leather balm. Avoid sustained immersion in torrential rain.
                </p>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-6 max-w-2xl text-xs">
                {hasPurchased ? (
                  <ReviewForm
                    key={`${product.id}-${userReview?.id || "new"}`}
                    productName={product.name}
                    initialReview={userReview}
                    onSubmit={({ rating, title, comment }) =>
                      submitReview({
                        productId: product.id,
                        orderId: purchasedOrder?.id || null,
                        authorName:
                          purchasedOrder?.shippingAddress?.fullName ||
                          user?.name ||
                          "Verified Customer",
                        authorEmail:
                          purchasedOrder?.shippingAddress?.email ||
                          user?.email ||
                          "",
                        rating,
                        title,
                        comment
                      })
                    }
                  />
                ) : (
                  <div className="p-4 bg-[#FAF8F5] rounded-xs border border-[#E7DED2] flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-bold text-[#171717]">
                        Purchased this product?
                      </p>
                      <p className="text-[#77716A] mt-0.5">
                        Only verified buyers can submit a rating and review. Complete a purchase to share your feedback.
                      </p>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  {customerReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-4 bg-[#FAF8F5] rounded-xs border border-[#E7DED2]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#171717]">
                          {rev.authorName}
                        </span>
                        <span className="text-[#26734D] font-semibold">
                          Verified Buyer • {rev.updatedAt || rev.createdAt}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 my-1.5">
                        <div className="flex text-[#C8A97E]">
                          {[...Array(5)].map((_, i) => (
                            <FiStar
                              key={i}
                              size={12}
                              className={
                                i < rev.rating ? "fill-[#C8A97E]" : "text-[#D4C8B8]"
                              }
                            />
                          ))}
                        </div>
                        {rev.title && (
                          <span className="font-bold text-[#171717]">
                            {rev.title}
                          </span>
                        )}
                      </div>
                      {rev.comment && (
                        <p className="text-[#77716A] mt-1">
                          &ldquo;{rev.comment}&rdquo;
                        </p>
                      )}
                    </div>
                  ))}

                  <div className="p-4 bg-[#FAF8F5] rounded-xs border border-[#E7DED2]">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#171717]">Rhea M.</span>
                      <span className="text-gray-400">Verified Buyer</span>
                    </div>
                    <div className="flex text-[#C8A97E] my-1">
                      {[...Array(5)].map((_, i) => (
                        <FiStar key={i} size={12} className="fill-[#C8A97E]" />
                      ))}
                    </div>
                    <p className="text-[#77716A] mt-1">
                      &ldquo;Astonishing build quality. Smells like an old-world Tuscan leather shop. Exceeded all expectations.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-extrabold text-[#171717] mb-8">
              You May Also Admire
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetails;
