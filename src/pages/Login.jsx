import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiLock, FiMail, FiArrowRight } from "react-icons/fi";
import { useAuth } from "../hooks/useAuth";
import BrandLogo from "../components/BrandLogo";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email);
    navigate("/profile");
  };

  return (
    <div className="bg-[#FAF8F5] min-h-[calc(100vh-140px)] flex items-center justify-center py-14 px-4">
      <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-xs border border-[#E7DED2] shadow-sm">
        <div className="mb-7 text-center">
          <Link
            to="/"
            className="inline-flex items-center group mb-4"
            aria-label="abcos Home"
          >
            <BrandLogo variant="light" size="sm" />
          </Link>
          <h1 className="text-2xl font-extrabold text-[#171717]">Sign In</h1>
          <p className="text-xs text-[#77716A] mt-1.5">
            Access your ABCOS account, saved wishlist, and order history
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-[#171717] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#FAF8F5] text-[#171717] border border-[#E7DED2] rounded-xs focus:border-[#C8A97E] outline-none"
                placeholder="you@example.com"
              />
              <FiMail className="absolute left-3.5 top-3.5 text-gray-400" size={14} />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#171717] mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#FAF8F5] text-[#171717] border border-[#E7DED2] rounded-xs focus:border-[#C8A97E] outline-none"
                placeholder="Enter your password"
              />
              <FiLock className="absolute left-3.5 top-3.5 text-gray-400" size={14} />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#171717] text-white py-3.5 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-[#C8A97E] hover:text-[#171717] transition flex items-center justify-center gap-2 mt-2"
          >
            <span>Sign In</span>
            <FiArrowRight size={14} />
          </button>
        </form>

        <p className="mt-6 pt-5 border-t border-[#E7DED2] text-center text-xs text-[#77716A]">
          New to Abcos?{" "}
          <Link to="/register" className="font-bold text-[#A8875F] hover:underline">
            Create an Account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
