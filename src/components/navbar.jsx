
import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
  FiShoppingBag,
  FiHeart,
  FiUser,
  FiMenu,
  FiX,
  FiSearch,
  FiLogOut,
  FiPackage,
  FiChevronDown,
  FiChevronRight
} from "react-icons/fi";

import { useCart } from "../hooks/useCart";
import { useWishlist } from "../hooks/useWishlist";
import { useAuth } from "../hooks/useAuth";
import { formatPrice } from "../utils/formatPrice";
import { FALLBACK_BAG_IMAGE, handleImageError } from "../utils/imageFallback";
import { initialDb } from "../data/productsData";

const CATEGORY_DROPDOWNS = {
  men: {
    allLink: "/category/men",
    allLabel: "All Men's Products",
    items: [
      {
        label: "Leather Belts",
        to: "/products?category=Men&search=Belt"
      },
      {
        label: "Formal Wallets",
        to: "/products?category=Men&search=Wallet"
      },
      {
        label: "Casual Wallets",
        to: "/products?category=Men&search=Wallet"
      },
      {
        label: "Card Holders",
        to: "/products?category=Men&search=Card Holder"
      },
      {
        label: "Accessories",
        to: "/products?category=Men&search=Accessories"
      }
    ]
  },

  women: {
    allLink: "/category/women",
    allLabel: "All Women's Products",
    items: [
      {
        label: "Women's Belts",
        to: "/products?category=Women&search=Belt"
      },
      {
        label: "Women's Wallets",
        to: "/products?category=Women&search=Wallet"
      },
      {
        label: "Fashion Accessories",
        to: "/products?category=Women&search=Accessories"
      }
    ]
  },

  travel: {
    allLink: "/category/unisex",
    allLabel: "All Accessories",
    items: [
      {
        label: "Travel Wallets",
        to: "/products?category=Unisex&search=Wallet"
      },
      {
        label: "Card Holders",
        to: "/products?category=Unisex&search=Card Holder"
      },
      {
        label: "Travel Accessories",
        to: "/products?category=Unisex&search=Travel"
      }
    ]
  }
};

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [openDropdown, setOpenDropdown] = useState(null);
  const [userDropdown, setUserDropdown] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(null);

  const dropdownTimerRef = useRef(null);
  const searchInputRef = useRef(null);

  const navigate = useNavigate();

  const { totalCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, isAuthenticated, logout } = useAuth();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === "k"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
        setSearchFocused(true);
      }

      if (e.key === "Escape") {
        setSearchFocused(false);
        setOpenDropdown(null);
        setUserDropdown(false);
        searchInputRef.current?.blur();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".nav-menu-container")) {
        setOpenDropdown(null);
      }

      if (!e.target.closest(".user-dropdown-container")) {
        setUserDropdown(false);
      }

      if (!e.target.closest(".search-dropdown-container")) {
        setSearchFocused(false);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  // Desktop dropdown handlers
  const handleDropdownEnter = (key) => {
    if (dropdownTimerRef.current) {
      clearTimeout(dropdownTimerRef.current);
    }

    setOpenDropdown(key);
  };

  const handleDropdownLeave = () => {
    dropdownTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 180);
  };

  // Search submit
  const handleSearchSubmit = (e) => {
    e.preventDefault();

    const trimmed = searchQuery.trim();

    if (!trimmed) return;

    navigate(
      `/products?search=${encodeURIComponent(trimmed)}`
    );

    setSearchFocused(false);
    setMenuOpen(false);
  };

  // Live search results
  const liveSearchResults = searchQuery.trim()
    ? initialDb.products
      .filter((p) => {
        const q = searchQuery.toLowerCase();

        return (
          p.name?.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q) ||
          p.subCategory?.toLowerCase().includes(q) ||
          p.material?.toLowerCase().includes(q)
        );
      })
      .slice(0, 5)
    : [];

  // Logout
  const handleLogout = () => {
    logout();

    setUserDropdown(false);
    setMenuOpen(false);

    navigate("/");
  };

  // Desktop navigation styling
  const desktopLinkClass = ({ isActive }) =>
    `text-xs tracking-[1.2px] uppercase font-semibold transition-colors py-2 border-b-2 whitespace-nowrap ${isActive
      ? "text-[#C8A97E] border-[#C8A97E]"
      : "text-white/90 border-transparent hover:text-[#C8A97E]"
    }`;

  return (
    <header className="sticky top-0 z-50 select-none text-white">

      {/* TOP PROMO BAR */}

      <div className="bg-[#0A0908] text-[#C8A97E] text-[11px] tracking-wide py-1.5 px-4 text-center font-medium border-b border-[#242019]">
        Free shipping on orders above ₹999 • Use code WELCOME10 for 10% off
      </div>

      {/* MAIN NAVIGATION BAR */}

      <nav className="relative bg-[#0E0D0C]/95 backdrop-blur-xl border-b border-[#29241B] nav-menu-container">

        <div className="container h-[70px] flex items-center justify-between gap-3 lg:gap-5">

          {/* ABCOS BRAND NAME */}

          <Link
            to="/"
            className="shrink-0 flex items-center group"
            aria-label="ABCOS Home"
          >
            <div className="flex flex-col leading-tight">

              <span className="font-brand text-xl sm:text-2xl font-bold tracking-[0.18em] lowercase text-white group-hover:text-[#E8D3B4] transition-colors">
                abcos
              </span>

              <span className="text-[8px] sm:text-[9px] tracking-[0.12em] uppercase text-[#C8A97E] mt-1 font-medium whitespace-nowrap">
                Marketing Belts &amp; Wallets
              </span>

            </div>
          </Link>

          {/* DESKTOP NAVIGATION LINKS */}

          <div className="hidden lg:flex items-center gap-4 xl:gap-6 shrink-0">

            <NavLink to="/" end className={desktopLinkClass}>
              Home
            </NavLink>

            <NavLink to="/products" className={desktopLinkClass}>
              Shop
            </NavLink>

            {["men", "women", "travel"].map((key) => {
              const group = CATEGORY_DROPDOWNS[key];
              const isOpen = openDropdown === key;

              return (
                <div
                  key={key}
                  className="relative py-2"
                  onMouseEnter={() => handleDropdownEnter(key)}
                  onMouseLeave={handleDropdownLeave}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();

                      setOpenDropdown(isOpen ? null : key);
                    }}
                    className={`text-xs tracking-[1.2px] uppercase font-semibold transition-colors border-b-2 flex items-center gap-1 whitespace-nowrap bg-transparent ${isOpen
                      ? "text-[#C8A97E] border-[#C8A97E]"
                      : "text-white/90 border-transparent hover:text-[#C8A97E]"
                      }`}
                  >
                    <span>{key}</span>

                    <FiChevronDown
                      size={12}
                      className={`transition-transform duration-200 ${isOpen
                        ? "rotate-180 text-[#C8A97E]"
                        : ""
                        }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2 w-56 z-50">

                      <div className="bg-[#14120E] border border-[#332C21] rounded-xs shadow-2xl py-2">

                        <Link
                          to={group.allLink}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-xs font-bold text-[#C8A97E] border-b border-[#242018] hover:bg-[#1C1914]"
                        >
                          {group.allLabel} →
                        </Link>

                        {group.items.map((item) => (
                          <Link
                            key={item.label}
                            to={item.to}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-4 py-2 text-xs text-gray-200 hover:bg-[#1C1914] hover:text-[#C8A97E] transition"
                          >
                            {item.label}
                          </Link>
                        ))}

                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <NavLink to="/orders" className={desktopLinkClass}>
              My Orders
            </NavLink>

          </div>

          {/* DESKTOP SEARCH BAR */}

          <div className="hidden md:block flex-1 max-w-md lg:max-w-lg relative search-dropdown-container">

            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-2.5 h-10 w-full bg-[#1A1713] border border-[#383126] focus-within:border-[#C8A97E] rounded-full px-4 transition"
            >
              <FiSearch
                size={16}
                className="text-[#C8A97E] shrink-0"
              />

              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search belts, wallets, accessories..."
                className="w-full bg-transparent border-0 p-0 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-0 focus:shadow-none"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="text-gray-400 hover:text-white p-0.5 shrink-0"
                >
                  <FiX size={15} />
                </button>
              )}

            </form>

            {/* SEARCH SUGGESTIONS */}

            {searchFocused && searchQuery.trim() && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-[#14120E] border border-[#332C21] rounded-xs shadow-2xl z-50 overflow-hidden">

                {liveSearchResults.length === 0 ? (
                  <p className="p-4 text-center text-xs text-gray-400">
                    No products found for &ldquo;{searchQuery}&rdquo;.
                  </p>
                ) : (
                  <div className="divide-y divide-[#242018] max-h-80 overflow-y-auto">

                    {liveSearchResults.map((prod) => (
                      <Link
                        key={prod.id}
                        to={`/product/${prod.id}`}
                        onClick={() => setSearchFocused(false)}
                        className="p-3 flex items-center justify-between gap-3 hover:bg-[#1C1914] transition"
                      >

                        <div className="flex items-center gap-3 min-w-0">

                          <img
                            src={
                              (prod.images && prod.images[0]) || FALLBACK_BAG_IMAGE
                            }
                            alt={prod.name}
                            onError={handleImageError}
                            className="w-10 h-11 object-cover rounded-xs border border-[#332C21] shrink-0"
                          />

                          <div className="min-w-0">

                            <p className="text-xs font-semibold text-white truncate">
                              {prod.name}
                            </p>

                            <p className="text-[11px] text-gray-400 truncate">
                              {prod.category} • {prod.subCategory}
                            </p>

                          </div>
                        </div>

                        <span className="text-xs font-bold text-[#C8A97E] shrink-0">
                          {formatPrice(prod.price)}
                        </span>

                      </Link>
                    ))}

                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="w-full py-2.5 text-center text-xs font-semibold text-[#C8A97E] hover:bg-[#1C1914] transition"
                    >
                      View all results →
                    </button>

                  </div>
                )}
              </div>
            )}

          </div>

          {/* RIGHT SIDE ICONS */}

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">

            {/* WISHLIST */}

            <Link
              to="/wishlist"
              className="relative text-white hover:text-[#C8A97E] transition-colors p-1.5 flex items-center justify-center"
              title="Wishlist"
              aria-label="Wishlist"
            >
              <FiHeart size={20} />

              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#C8A97E] text-[#121212] text-[10px] font-bold min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* SHOPPING CART */}

            <Link
              to="/cart"
              className="relative text-white hover:text-[#C8A97E] transition-colors p-1.5 flex items-center justify-center"
              aria-label="Shopping Bag"
            >
              <FiShoppingBag size={20} />

              {totalCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#C8A97E] text-[#121212] text-[10px] font-bold min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </Link>

            {/* USER ACCOUNT */}

            <div className="relative user-dropdown-container">

              {isAuthenticated ? (
                <div>

                  <button
                    type="button"
                    onClick={() => setUserDropdown(!userDropdown)}
                    className="flex items-center gap-2 text-white text-xs hover:text-[#C8A97E] transition p-1"
                    aria-label="Account menu"
                  >

                    <span className="w-8 h-8 rounded-full bg-[#242018] border border-[#C8A97E] flex items-center justify-center text-[#C8A97E]">
                      <FiUser size={15} />
                    </span>

                    <span className="hidden xl:inline max-w-[85px] truncate font-medium text-xs">
                      {user?.name}
                    </span>

                  </button>

                  {/* USER DROPDOWN */}

                  {userDropdown && (
                    <div className="absolute right-0 top-full pt-2 w-48 z-50">

                      <div className="bg-[#14120E] text-white border border-[#332C21] rounded-xs shadow-2xl py-2">

                        <div className="px-4 py-2 border-b border-[#242018]">

                          <p className="text-xs font-bold text-white truncate">
                            {user?.name}
                          </p>

                          <p className="text-[10px] text-gray-400 truncate">
                            {user?.email}
                          </p>

                        </div>

                        <Link
                          to="/profile"
                          onClick={() => setUserDropdown(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-white hover:bg-[#1E1B15] hover:text-[#C8A97E] transition"
                        >
                          <FiUser size={14} />
                          My Profile
                        </Link>

                        <Link
                          to="/orders"
                          onClick={() => setUserDropdown(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-white hover:bg-[#1E1B15] hover:text-[#C8A97E] transition"
                        >
                          <FiPackage size={14} />
                          My Orders
                        </Link>

                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-left text-red-400 hover:bg-[#1E1B15] transition border-t border-[#242018]"
                        >
                          <FiLogOut size={14} />
                          Sign Out
                        </button>

                      </div>
                    </div>
                  )}

                </div>
              ) : (
                <Link
                  to="/login"
                  className="bg-[#C8A97E] text-[#121212] px-3.5 py-1.5 rounded-xs text-xs font-bold tracking-wider uppercase hover:bg-white transition whitespace-nowrap"
                >
                  Sign In
                </Link>
              )}

            </div>

            {/* MOBILE MENU BUTTON */}

            <button
              type="button"
              className="lg:hidden text-white hover:text-[#C8A97E] p-1.5 transition"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation drawer"
            >
              {menuOpen ? (
                <FiX size={24} />
              ) : (
                <FiMenu size={24} />
              )}
            </button>

          </div>
        </div>
      </nav>

      {/* MOBILE NAVIGATION DRAWER */}

      {menuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[99px] bottom-0 bg-[#0E0D0C]/98 backdrop-blur-xl border-t border-[#29241B] p-5 overflow-y-auto z-50">

          <div className="space-y-4">

            {/* MOBILE SEARCH */}

            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-2.5 h-11 bg-[#1A1713] border border-[#383126] focus-within:border-[#C8A97E] rounded-full px-4"
            >

              <FiSearch
                size={16}
                className="text-[#C8A97E] shrink-0"
              />

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search belts, wallets, accessories..."
                className="w-full bg-transparent border-0 p-0 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-0 focus:shadow-none"
              />

            </form>

            {/* MOBILE LINKS */}

            <div className="divide-y divide-[#242018] text-sm font-semibold text-white">

              <Link
                onClick={() => setMenuOpen(false)}
                to="/"
                className="flex items-center justify-between py-3.5 hover:text-[#C8A97E]"
              >
                <span>Home</span>
                <FiChevronRight size={14} className="text-gray-500" />
              </Link>

              <Link
                onClick={() => setMenuOpen(false)}
                to="/products"
                className="flex items-center justify-between py-3.5 hover:text-[#C8A97E]"
              >
                <span>Shop All Products</span>
                <FiChevronRight size={14} className="text-gray-500" />
              </Link>

              {/* MOBILE CATEGORY DROPDOWNS */}

              {["men", "women", "travel"].map((key) => {
                const group = CATEGORY_DROPDOWNS[key];
                const isOpen = mobileCatOpen === key;

                return (
                  <div key={key} className="py-2">

                    <button
                      type="button"
                      onClick={() =>
                        setMobileCatOpen(isOpen ? null : key)
                      }
                      className="w-full flex items-center justify-between py-2 text-white hover:text-[#C8A97E] capitalize"
                    >

                      <span>{key}</span>

                      <FiChevronDown
                        size={14}
                        className={`text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""
                          }`}
                      />

                    </button>

                    {isOpen && (
                      <div className="pl-4 py-2 space-y-2 text-xs text-gray-300 border-l border-[#332C21] ml-2">

                        <Link
                          onClick={() => setMenuOpen(false)}
                          to={group.allLink}
                          className="block text-[#C8A97E] font-bold py-1"
                        >
                          {group.allLabel} →
                        </Link>

                        {group.items.map((item) => (
                          <Link
                            key={item.label}
                            onClick={() => setMenuOpen(false)}
                            to={item.to}
                            className="block py-1 hover:text-white"
                          >
                            {item.label}
                          </Link>
                        ))}

                      </div>
                    )}

                  </div>
                );
              })}

              <Link
                onClick={() => setMenuOpen(false)}
                to="/orders"
                className="flex items-center justify-between py-3.5 hover:text-[#C8A97E]"
              >
                <span>My Orders</span>
                <FiChevronRight size={14} className="text-gray-500" />
              </Link>

              <Link
                onClick={() => setMenuOpen(false)}
                to={isAuthenticated ? "/profile" : "/login"}
                className="flex items-center justify-between py-3.5 hover:text-[#C8A97E]"
              >

                <span>
                  {isAuthenticated
                    ? `Profile (${user?.name})`
                    : "Sign In"}
                </span>

                <FiChevronRight
                  size={14}
                  className="text-gray-500"
                />

              </Link>

              {/* MOBILE LOGOUT */}

              {isAuthenticated && (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center justify-between py-3.5 text-red-400 hover:text-red-300"
                >
                  <span>Sign Out</span>
                  <FiLogOut size={16} />
                </button>
              )}

            </div>
          </div>
        </div>
      )}

    </header>
  );
}

export default Navbar;
