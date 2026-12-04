import { Link, useNavigate } from "react-router-dom";
import { FiPackage, FiHeart, FiLogOut, FiUser } from "react-icons/fi";
import { useAuth } from "../hooks/useAuth";
import { useWishlist } from "../hooks/useWishlist";

function Profile() {
  const { user, logout, orders } = useAuth();
  const { wishlistCount } = useWishlist();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="bg-[#FAF8F5] min-h-[500px] flex items-center justify-center py-20">
        <div className="container max-w-md text-center bg-white p-10 rounded-xs border border-[#E7DED2]">
          <h2 className="text-2xl font-extrabold text-[#171717]">Sign In Required</h2>
          <p className="text-xs text-[#77716A] mt-2">
            Please sign in to view your profile and order history.
          </p>
          <Link
            to="/login"
            className="inline-block mt-6 bg-[#171717] text-[#C8A97E] px-8 py-3 text-xs font-bold uppercase tracking-wider rounded-xs"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-12">
      <div className="container max-w-4xl">
        {/* PROFILE CARD */}
        <div className="bg-[#171717] text-white p-8 rounded-xs border border-[#2E2E2E] flex flex-col sm:flex-row items-center gap-6 mb-8">
          <div className="w-20 h-20 rounded-full bg-[#2A251D] border-2 border-[#C8A97E] flex items-center justify-center text-[#C8A97E] shrink-0">
            <FiUser size={32} />
          </div>

          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-2xl font-extrabold text-white">{user.name}</h1>
            <p className="text-xs text-gray-400 mt-1">
              {user.email}
              {user.phone ? ` • ${user.phone}` : ""}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="border border-[#C8A97E] text-[#C8A97E] hover:bg-[#C8A97E] hover:text-[#171717] px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xs transition flex items-center gap-2"
          >
            <FiLogOut size={14} /> Sign Out
          </button>
        </div>

        {/* SUMMARY LINKS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link
            to="/orders"
            className="bg-white p-6 rounded-xs border border-[#E7DED2] shadow-xs hover:border-[#C8A97E] transition group"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase text-[#77716A]">My Orders</p>
                <p className="text-3xl font-extrabold text-[#171717] mt-1">{orders.length}</p>
              </div>
              <div className="p-3 bg-[#FAF8F5] rounded-full text-[#C8A97E] group-hover:bg-[#171717] transition">
                <FiPackage size={22} />
              </div>
            </div>
            <span className="text-[11px] font-semibold text-[#A8875F] mt-3 inline-block">
              View Order History →
            </span>
          </Link>

          <Link
            to="/wishlist"
            className="bg-white p-6 rounded-xs border border-[#E7DED2] shadow-xs hover:border-[#C8A97E] transition group"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase text-[#77716A]">Saved Items</p>
                <p className="text-3xl font-extrabold text-[#171717] mt-1">{wishlistCount}</p>
              </div>
              <div className="p-3 bg-[#FAF8F5] rounded-full text-[#C8A97E] group-hover:bg-[#171717] transition">
                <FiHeart size={22} />
              </div>
            </div>
            <span className="text-[11px] font-semibold text-[#A8875F] mt-3 inline-block">
              View Wishlist →
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Profile;
