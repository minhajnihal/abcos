import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { FiFilter, FiSearch, FiX, FiSliders } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/pagination";
import Loader from "../components/Loader";
import QuickViewModal from "../components/QuickViewModal";
import { getProducts } from "../services/productService";

const PAGE_SIZE = 12;

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Directly derive category and search from searchParams!
  const selectedCategory = searchParams.get("category") || "All";
  const searchQuery = searchParams.get("search") || "";

  const [selectedSubCategory, setSelectedSubCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange] = useState(25000);
  const [currentPage, setCurrentPage] = useState(1);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    let isMounted = true;
    getProducts().then((data) => {
      if (isMounted) {
        setProducts(data);
        setLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Collect available subcategories
  const availableSubCategories = useMemo(() => {
    const list = new Set();
    products.forEach((p) => {
      if (
        selectedCategory === "All" ||
        p.category.toLowerCase() === selectedCategory.toLowerCase()
      ) {
        if (p.subCategory) list.add(p.subCategory);
      }
    });
    return ["All", ...Array.from(list)];
  }, [products, selectedCategory]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (selectedCategory !== "All") {
      result = result.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // SubCategory filter
    if (selectedSubCategory !== "All") {
      result = result.filter(
        (p) => p.subCategory.toLowerCase() === selectedSubCategory.toLowerCase()
      );
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subCategory.toLowerCase().includes(q)
      );
    }

    // Price range
    result = result.filter((p) => p.price <= priceRange);

    // Sorting
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "discount":
        result.sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0));
        break;
      default: // featured
        result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return result;
  }, [products, selectedCategory, selectedSubCategory, searchQuery, priceRange, sortBy]);

  // Pagination calculation
  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / PAGE_SIZE);
  const currentItems = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const resetFilters = () => {
    setSelectedSubCategory("All");
    setSortBy("featured");
    setCurrentPage(1);
    setSearchParams({});
  };

  const handleCategorySelect = (cat) => {
    setSelectedSubCategory("All");
    setCurrentPage(1);
    if (cat === "All") {
      const newParams = new URLSearchParams(searchParams);
      newParams.delete("category");
      setSearchParams(newParams);
    } else {
      const newParams = new URLSearchParams(searchParams);
      newParams.set("category", cat);
      setSearchParams(newParams);
    }
  };

  const handleSearchChange = (val) => {
    setCurrentPage(1);
    const newParams = new URLSearchParams(searchParams);
    if (val) {
      newParams.set("search", val);
    } else {
      newParams.delete("search");
    }
    setSearchParams(newParams);
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-10">
      <div className="container">
        {/* HEADER HERO */}
        <div className="bg-[#171717] text-white p-8 sm:p-12 rounded-xs border border-[#2E2E2E] shadow-xl mb-10 relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <span className="text-[#C8A97E] text-[11px] font-bold uppercase tracking-[3px]">
              The Bag Atelier Catalog
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold mt-2 tracking-tight">
              100 Masterpieces of Fine Craftsmanship
            </h1>
            <p className="text-gray-300 text-xs sm:text-sm mt-3 font-light leading-relaxed">
              Explore our full collection of men’s executive briefcases, women’s structured handbags, and travel weekenders handcrafted from certified Italian tanneries.
            </p>
          </div>
          <div className="absolute right-6 -bottom-10 text-white/5 font-extrabold text-9xl select-none pointer-events-none">
            100
          </div>
        </div>

        {/* CONTROLS STRIP */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-white p-4 rounded-xs border border-[#E7DED2] shadow-xs mb-8">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {["All", "Men", "Women", "Unisex"].map((cat) => {
              const count =
                cat === "All"
                  ? 100
                  : cat === "Men"
                  ? 45
                  : cat === "Women"
                  ? 45
                  : 10;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategorySelect(cat)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xs transition whitespace-nowrap ${
                    selectedCategory.toLowerCase() === cat.toLowerCase()
                      ? "bg-[#171717] text-[#C8A97E]"
                      : "bg-[#F5F0E8] text-[#77716A] hover:text-[#171717]"
                  }`}
                >
                  {cat === "Unisex" ? "Travel / Unisex" : cat} ({count})
                </button>
              );
            })}
          </div>

          {/* Search, Sort, & Filter Toggle */}
          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-grow sm:w-60">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search by name, leather..."
                className="w-full text-xs pl-8 pr-7 py-2 bg-[#FAF8F5] border border-[#E7DED2] rounded-xs focus:border-[#C8A97E] outline-none"
              />
              <FiSearch className="absolute left-2.5 top-2.5 text-gray-400" size={13} />
              {searchQuery && (
                <button
                  onClick={() => handleSearchChange("")}
                  className="absolute right-2.5 top-2.5 text-gray-400 hover:text-black"
                >
                  <FiX size={13} />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              className="text-xs bg-[#FAF8F5] border border-[#E7DED2] rounded-xs px-3 py-2 outline-none font-medium text-[#171717] focus:border-[#C8A97E]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="discount">Biggest Discount</option>
            </select>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="lg:hidden p-2 bg-[#171717] text-white rounded-xs"
              title="Filter by subcategory & price"
            >
              <FiFilter size={15} />
            </button>
          </div>
        </div>

        {/* SUBCATEGORY PILLS (DESKTOP) */}
        <div className="hidden lg:flex items-center gap-2 mb-8 overflow-x-auto pb-1">
          <span className="text-xs font-bold text-[#77716A] uppercase tracking-wider mr-2 flex items-center gap-1">
            <FiSliders size={12} /> Silhouette:
          </span>
          {availableSubCategories.map((sub) => (
            <button
              key={sub}
              onClick={() => {
                setSelectedSubCategory(sub);
                setCurrentPage(1);
              }}
              className={`px-3 py-1 text-xs rounded-full border transition whitespace-nowrap ${
                selectedSubCategory.toLowerCase() === sub.toLowerCase()
                  ? "bg-[#C8A97E] text-[#171717] border-[#C8A97E] font-semibold"
                  : "bg-white text-[#77716A] border-[#E7DED2] hover:border-[#C8A97E]"
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        {/* MOBILE FILTERS DRAWER */}
        {showMobileFilters && (
          <div className="lg:hidden bg-white p-5 rounded-xs border border-[#E7DED2] mb-8 shadow-md">
            <div className="flex items-center justify-between pb-3 border-b border-[#E7DED2] mb-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#171717]">
                Filters & Silhouettes
              </h3>
              <button onClick={() => setShowMobileFilters(false)}>
                <FiX size={16} />
              </button>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-bold text-[#77716A] uppercase mb-2">
                Silhouette
              </label>
              <div className="flex flex-wrap gap-1.5">
                {availableSubCategories.map((sub) => (
                  <button
                    key={sub}
                    onClick={() => {
                      setSelectedSubCategory(sub);
                      setCurrentPage(1);
                      setShowMobileFilters(false);
                    }}
                    className={`px-3 py-1 text-xs rounded-full border ${
                      selectedSubCategory === sub
                        ? "bg-[#C8A97E] text-[#171717] border-[#C8A97E] font-semibold"
                        : "bg-white text-[#77716A] border-[#E7DED2]"
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={resetFilters}
              className="w-full text-center py-2 text-xs text-[#77716A] hover:text-[#171717] underline"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* ACTIVE FILTER BADGES */}
        {(selectedCategory !== "All" ||
          selectedSubCategory !== "All" ||
          searchQuery.trim()) && (
          <div className="flex flex-wrap items-center gap-2 mb-6 text-xs">
            <span className="text-[#77716A] font-medium">Active Filters:</span>
            {selectedCategory !== "All" && (
              <span className="inline-flex items-center gap-1 bg-white border border-[#E7DED2] px-2.5 py-1 rounded-xs">
                Category: <strong>{selectedCategory}</strong>
                <button
                  onClick={() => handleCategorySelect("All")}
                  className="text-gray-400 hover:text-black ml-1"
                >
                  ×
                </button>
              </span>
            )}
            {selectedSubCategory !== "All" && (
              <span className="inline-flex items-center gap-1 bg-white border border-[#E7DED2] px-2.5 py-1 rounded-xs">
                Silhouette: <strong>{selectedSubCategory}</strong>
                <button
                  onClick={() => {
                    setSelectedSubCategory("All");
                    setCurrentPage(1);
                  }}
                  className="text-gray-400 hover:text-black ml-1"
                >
                  ×
                </button>
              </span>
            )}
            {searchQuery.trim() && (
              <span className="inline-flex items-center gap-1 bg-white border border-[#E7DED2] px-2.5 py-1 rounded-xs">
                Keyword: <strong>"{searchQuery}"</strong>
                <button
                  onClick={() => handleSearchChange("")}
                  className="text-gray-400 hover:text-black ml-1"
                >
                  ×
                </button>
              </span>
            )}
            <button
              onClick={resetFilters}
              className="text-[#A8875F] hover:underline font-semibold ml-2"
            >
              Clear All
            </button>
          </div>
        )}

        {/* PRODUCTS GRID */}
        {loading ? (
          <Loader message="Loading luxury inventory..." />
        ) : currentItems.length === 0 ? (
          <div className="bg-white p-16 rounded-xs border border-[#E7DED2] text-center my-8">
            <h3 className="text-xl font-bold text-[#171717]">No Bags Match Your Criteria</h3>
            <p className="text-xs text-[#77716A] mt-2 max-w-md mx-auto">
              We couldn't find any bag matching your selected combination of filters or search query.
            </p>
            <button
              onClick={resetFilters}
              className="mt-6 bg-[#171717] text-[#C8A97E] px-6 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-[#C8A97E] hover:text-[#171717] transition"
            >
              Reset All Filters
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
                window.scrollTo({ top: 300, behavior: "smooth" });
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

export default Products;
