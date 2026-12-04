import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiShield, FiTruck, FiRefreshCw } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import Loader from "../components/loader";
import QuickViewModal from "../components/QuickViewModal";
import { getProducts } from "../services/productService";
import { handleImageError } from "../utils/imageFallback";

const CATEGORIES = [
  {
    id: "men",
    title: "Men's Collection",
    desc: "Full-grain briefcases, commuter backpacks, and weekend holdalls.",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80",
    link: "/category/men"
  },
  {
    id: "women",
    title: "Women's Collection",
    desc: "Structured leather totes, shoulder bags, and evening clutches.",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80",
    link: "/category/women"
  },
  {
    id: "unisex",
    title: "Travel & Duffle",
    desc: "Weatherproof cabin duffels, carry-ons, and everyday slings.",
    image:
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=800&auto=format&fit=crop&q=80",
    link: "/category/unisex"
  }
];

function Home() {
  const [allProducts, setAllProducts] = useState([]);
  const [activeTab, setActiveTab] = useState("All");
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getProducts().then((data) => {
      if (mounted) {
        setAllProducts(data);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const displayedProducts = allProducts
    .filter((p) => {
      if (activeTab === "All") return true;
      if (activeTab === "Men") return p.category === "Men";
      if (activeTab === "Women") return p.category === "Women";
      if (activeTab === "Travel") {
        return p.category === "Unisex" || p.subCategory.includes("Travel");
      }
      return true;
    })
    .slice(0, 8);

  return (
    <div className="bg-[#FAF8F5]">
      {/* 1. HERO SECTION */}
      <section className="bg-[#0E0D0C] text-white border-b border-[#242019] min-h-[calc(100vh-100px)] flex items-center">
        <div className="container py-16 lg:py-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-[#C8A97E] text-xs font-semibold uppercase tracking-[2.5px] mb-4">
              ABCOS Signature Collection
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
              Crafted Bags for{" "}
              <span className="gold-gradient-text font-serif-luxury italic font-normal">
                Everyday Carry.
              </span>
            </h1>
            <p className="mt-5 text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl font-light">
              Discover durable leather briefcases, structured handbags, and travel duffels built for work, daily commutes, and weekend getaways.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mt-8">
              <Link
                to="/category/men"
                className="bg-[#C8A97E] text-[#121212] px-7 py-3.5 text-xs font-bold uppercase tracking-wider hover:bg-white transition rounded-xs"
              >
                Shop Men
              </Link>
              <Link
                to="/category/women"
                className="border border-[#C8A97E] text-[#C8A97E] px-7 py-3.5 text-xs font-bold uppercase tracking-wider hover:bg-[#C8A97E] hover:text-[#121212] transition rounded-xs"
              >
                Shop Women
              </Link>
              <Link
                to="/products"
                className="text-white hover:text-[#C8A97E] text-xs font-semibold tracking-wider uppercase flex items-center gap-2 ml-1 transition"
              >
                View All Bags <FiArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/4.5] max-w-md mx-auto rounded-xs overflow-hidden border border-[#2E2922] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1000&auto=format&fit=crop&q=80"
                alt="Handcrafted Leather Bag"
                onError={handleImageError}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY */}
      <section className="container py-16">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-3xl font-extrabold text-[#121212]">Shop by Category</h2>
          <p className="text-xs sm:text-sm text-[#736E67] mt-2">
            Browse curated bags tailored for work, daily essentials, and travel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={cat.link}
              className="group relative h-[380px] rounded-xs overflow-hidden border border-[#E8E0D5] shadow-sm flex flex-col justify-end p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={cat.image}
                alt={cat.title}
                onError={handleImageError}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              <div className="relative z-10 text-white">
                <h3 className="text-xl font-extrabold text-white group-hover:text-[#C8A97E] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-gray-300 mt-1.5 font-light line-clamp-2">
                  {cat.desc}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C8A97E]">
                  Explore <FiArrowRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS */}
      <section className="bg-white py-16 border-y border-[#E8E0D5]">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl font-extrabold text-[#121212]">Featured Bags</h2>
              <p className="text-xs text-[#736E67] mt-1">
                Popular designs across men&apos;s, women&apos;s, and travel collections.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-[#FAF8F5] p-1 rounded-xs border border-[#E8E0D5] overflow-x-auto">
              {["All", "Men", "Women", "Travel"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-xs transition whitespace-nowrap ${
                    activeTab === tab
                      ? "bg-[#121212] text-[#C8A97E]"
                      : "text-[#736E67] hover:text-[#121212]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <Loader message="Loading bags..." />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-[#121212] text-white px-8 py-3.5 text-xs font-bold uppercase tracking-wider hover:bg-[#C8A97E] hover:text-[#121212] transition rounded-xs"
            >
              <span>View All Bags</span>
              <FiArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. STORE HIGHLIGHTS */}
      <section className="container py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xs border border-[#E8E0D5] flex items-start gap-4">
            <FiTruck size={24} className="text-[#C8A97E] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-[#121212]">Free Express Shipping</h3>
              <p className="text-xs text-[#736E67] mt-1">
                Complimentary courier delivery on all orders above ₹999.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xs border border-[#E8E0D5] flex items-start gap-4">
            <FiRefreshCw size={24} className="text-[#C8A97E] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-[#121212]">30-Day Easy Returns</h3>
              <p className="text-xs text-[#736E67] mt-1">
                Hassle-free returns and exchanges on unused bags within 30 days.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xs border border-[#E8E0D5] flex items-start gap-4">
            <FiShield size={24} className="text-[#C8A97E] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-[#121212]">Quality Guarantee</h3>
              <p className="text-xs text-[#736E67] mt-1">
                Durable stitching and hardware backed by our structural warranty.
              </p>
            </div>
          </div>
        </div>
      </section>

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
}

export default Home;
