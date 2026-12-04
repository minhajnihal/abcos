import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMail, FiShield, FiTruck, FiRefreshCw } from "react-icons/fi";

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#141414] text-white border-t border-[#262626]">
      <div className="container py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2.5 group"
          >
            <span className="w-8 h-8 rounded-xs border border-[#C8A97E]/70 bg-[#1C1813] flex items-center justify-center font-brand text-sm font-bold text-[#C8A97E]">
              A
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-brand text-2xl font-bold tracking-[0.26em] text-white">
                ABCOS
              </span>
              <span className="text-[8px] tracking-[0.32em] uppercase text-[#A8875F] mt-1 font-medium">
                Leather &amp; Carry
              </span>
            </div>
          </Link>
          <p className="text-gray-400 mt-4 text-xs leading-relaxed">
            Quality leather briefcases, structured handbags, and durable travel duffels crafted for everyday use.
          </p>
          <div className="mt-5 space-y-2 text-xs text-gray-400">
            <p className="flex items-center gap-2">
              <FiTruck className="text-[#C8A97E]" /> Free shipping over ₹999
            </p>
            <p className="flex items-center gap-2">
              <FiRefreshCw className="text-[#C8A97E]" /> 30-day easy returns
            </p>
            <p className="flex items-center gap-2">
              <FiShield className="text-[#C8A97E]" /> Structural warranty
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[2px] text-[#C8A97E] mb-4">
            Shop
          </h3>
          <ul className="flex flex-col gap-2.5 text-xs text-gray-400">
            <li><Link to="/products" className="hover:text-white transition">All Bags</Link></li>
            <li><Link to="/category/men" className="hover:text-white transition">Men&apos;s Collection</Link></li>
            <li><Link to="/category/women" className="hover:text-white transition">Women&apos;s Collection</Link></li>
            <li><Link to="/category/unisex" className="hover:text-white transition">Travel &amp; Duffle</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[2px] text-[#C8A97E] mb-4">
            Account
          </h3>
          <ul className="flex flex-col gap-2.5 text-xs text-gray-400">
            <li><Link to="/orders" className="hover:text-white transition">My Orders</Link></li>
            <li><Link to="/wishlist" className="hover:text-white transition">Wishlist</Link></li>
            <li><Link to="/cart" className="hover:text-white transition">Shopping Cart</Link></li>
            <li><Link to="/profile" className="hover:text-white transition">My Profile</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[2px] text-[#C8A97E] mb-4">
            Newsletter
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Subscribe for new arrivals and seasonal offers.
          </p>

          {subscribed ? (
            <p className="text-xs text-[#C8A97E] mt-4 font-semibold">
              Thanks for subscribing.
            </p>
          ) : (
            <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="bg-[#242424] text-white text-xs px-3.5 py-2.5 border border-[#3A3A3A] focus:border-[#C8A97E] outline-none rounded-xs placeholder-gray-500"
              />
              <button
                type="submit"
                className="bg-[#C8A97E] text-[#171717] text-xs font-bold uppercase tracking-wider py-2.5 rounded-xs hover:bg-white transition"
              >
                Subscribe
              </button>
            </form>
          )}

          <a
            href="mailto:support@abcos.com"
            className="inline-flex items-center gap-2 text-xs text-gray-400 hover:text-[#C8A97E] mt-4 transition"
          >
            <FiMail size={14} /> support@abcos.com
          </a>
        </div>
      </div>

      <div className="border-t border-[#262626] py-5 text-center text-xs text-gray-500">
        <div className="container">
          © {new Date().getFullYear()} ABCOS. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
