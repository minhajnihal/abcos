import { useState, useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { FiSliders, FiArrowLeft } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/pagination";
import Loader from "../components/loader";
import QuickViewModal from "../components/QuickViewModal";
import { getProducts } from "../services/productService";
import { handleImageError } from "../utils/imageFallback";

const PAGE_SIZE = 12;

const CATEGORY_META = {
  men: {
    title: "Men's Collection",
    subtitle: "Atelier Masculin",
    tagline: "45 Executive Briefcases, Commuter Backpacks, and Weekend Holdalls",
    description: "Designed for the modern professional. Crafted from heavy Tuscan full-grain cowhide, ballistic nylon, and water-repellent duck canvas.",
    bannerImage: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1200&auto=format&fit=crop&q=80",
    filterKey: "Men"
  },
  women: {
    title: "Women's Collection",
    subtitle: "Haute Maroquinerie",
    tagline: "45 Structured Totes, Quilted Crossbodies, and Sculpted Clutches",
    description: "Architectural elegance meets everyday luxury. Featuring supple Italian lambskin, Saffiano leather, and solid gold-plated hardware.",
    bannerImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1200&auto=format&fit=crop&q=80",
    filterKey: "Women"
  },
  unisex: {
    title: "Travel & Duffle",
    subtitle: "Voyage Essentials",
    tagline: "10 All-Weather Holdalls, Technical Slings, and Cabin Duffels",
    description: "Engineered for effortless voyages. Water-sealed zippers, modular carry systems, and generous cabin-compliant volume.",
    bannerImage: "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=1200&auto=format&fit=crop&q=80",
    filterKey: "Unisex"
  }
};

function CategoryProducts() {
  const { categoryName } = useParams();
  const normalizedKey = (categoryName || "men").toLowerCase();
  const meta = CATEGORY_META[normalizedKey] || CATEGORY_META.men;

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubCategory, setSelectedSubCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    let isMounted = true;
    getProducts({ category: meta.filterKey }).then((data) => {
      if (isMounted) {
        setProducts(data);
        setLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [meta.filterKey]);

  // Available subcategories
  const subCategories = useMemo(() => {
    const set = new Set();
    products.forEach((p) => {
      if (p.subCategory) set.add(p.subCategory);
    });
    return ["All", ...Array.from(set)];
  }, [products]);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedSubCategory !== "All") {
      list = list.filter(
        (p) => p.subCategory.toLowerCase() === selectedSubCategory.toLowerCase()
      );
    }

    switch (sortBy) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "discount":
        list.sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0));
        break;
      default:
        list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return list;
  }, [products, selectedSubCategory, sortBy]);

  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / PAGE_SIZE);
  const currentItems = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <div className="bg-[#FAF8F5] min-h-screen pb-16">
      {/* EDITORIAL BANNER */}
      <div className="relative bg-[#171717] text-white overflow-hidden py-16 sm:py-24 border-b border-[#292929]">
        <img
          src={meta.bannerImage}
          alt={meta.title}
          onError={handleImageError}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-transparent"></div>

        <div className="container relative z-10 max-w-3xl">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-gray-400 hover:text-[#C8A97E] transition mb-6"
          >
            <FiArrowLeft size={14} /> Back to All Bags
          </Link>

          <span className="block text-[#C8A97E] text-xs font-bold uppercase tracking-[3px]">
            {meta.subtitle}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-2">
            {meta.title}
          </h1>
          <p className="text-[#C8A97E] text-sm font-medium mt-2">
            {meta.tagline}
          </p>
          <p className="text-gray-300 text-xs sm:text-sm mt-4 font-light leading-relaxed max-w-xl">
            {meta.description}
          </p>
        </div>
      </div>

      <div className="container mt-10">
        {/* SUBCATEGORY & SORT CONTROLS */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-xs border border-[#E7DED2] shadow-xs mb-8">
          {/* Subcategory Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            <span className="text-xs font-bold text-[#77716A] uppercase tracking-wider mr-1 flex items-center gap-1 shrink-0">
              <FiSliders size={12} /> Silhouette:
            </span>
            {subCategories.map((sub) => (
              <button
                key={sub}
                onClick={() => {
                  setSelectedSubCategory(sub);
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-full border transition whitespace-nowrap ${
                  selectedSubCategory.toLowerCase() === sub.toLowerCase()
                    ? "bg-[#171717] text-[#C8A97E] border-[#171717] font-semibold"
                    : "bg-[#FAF8F5] text-[#77716A] border-[#E7DED2] hover:border-[#C8A97E]"
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-[#77716A]">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              className="text-xs bg-[#FAF8F5] border border-[#E7DED2] rounded-xs px-3 py-1.5 outline-none font-medium text-[#171717] focus:border-[#C8A97E]"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="discount">Biggest Savings</option>
            </select>
          </div>
        </div>

        {/* PRODUCTS GRID */}
        {loading ? (
          <Loader message={`Loading ${meta.title}...`} />
        ) : currentItems.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-xs border border-[#E7DED2]">
            <p className="text-sm text-[#77716A]">No bags found in this subcategory.</p>
            <button
              onClick={() => {
                setSelectedSubCategory("All");
                setCurrentPage(1);
              }}
              className="mt-4 text-xs font-bold text-[#171717] bg-[#C8A97E] px-4 py-2 rounded-xs"
            >
              Show All {meta.title}
            </button>
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {currentItems.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              ))}
            </div>

            {/* PAGINATION */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => {
                setCurrentPage(page);
                window.scrollTo({ top: 350, behavior: "smooth" });
              }}
              totalItems={totalItems}
              pageSize={PAGE_SIZE}
            />
          </div>
        )}
      </div>

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
}

export default CategoryProducts;
