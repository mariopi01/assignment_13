import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useQuery } from "@tanstack/react-query"; // Import useQuery
import axios from "axios"; // Import axios
import { clsx } from "clsx";

import { RootState } from "@/redux/store";
import { logout } from "@/redux/slices/authSlice";

// Tipe data minimal untuk Cart (hanya butuh untuk hitung items)
interface CartItem {
  id: number;
}

interface CartGroup {
  items: CartItem[];
}

interface CartResponse {
  data: {
    cart: CartGroup[];
  };
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const { user, token } = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const isHomePage = location.pathname === "/";

  // --- 1. FETCH CART COUNT ---
  const { data: cartData } = useQuery({
    queryKey: ["cart"], // Key sama dengan di MyCart/Checkout agar sinkron
    queryFn: async () => {
      if (!token) return null;
      const response = await axios.get<CartResponse>(
        "https://restaurant-be-400174736012.asia-southeast2.run.app/api/cart",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return response.data;
    },
    enabled: !!token, // Hanya fetch jika user login
    retry: false,
  });

  // Hitung total item (Total unique menu items across all restaurants)
  const cartGroups = cartData?.data?.cart || [];
  const totalItems = cartGroups.reduce((acc, group) => acc + group.items.length, 0);

  // --- SCROLL EFFECT ---
  useEffect(() => {
    if (!isHomePage) {
      setIsScrolled(true);
      return;
    }
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  // --- HANDLERS ---
  const handleLogout = () => {
    dispatch(logout());
    setIsMenuOpen(false);
    navigate("/auth");
  };

  const handleNavigate = (path: string) => {
    setIsMenuOpen(false);
    navigate(path);
  };

  // --- STYLES ---
  const headerClass = clsx(
    "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-4 md:px-8 h-20 flex items-center justify-between font-sans",
    isScrolled 
      ? "bg-white shadow-[0px_0px_20px_0px_#CBCACA40]" 
      : "bg-transparent"
  );

  const textClass = isScrolled ? "text-[#0A0D12]" : "text-white";
  const logoSrc = isScrolled ? "/foody_logo.png" : "/foody_logo_white.png";

  return (
    <>
      <header className={headerClass}>
        
        {/* --- KIRI: Logo + Text --- */}
        <Link to="/" className="flex items-center gap-2">
          <img 
            src={logoSrc} 
            alt="Foody Logo" 
            className="w-8 h-8 object-contain transition-opacity duration-300" 
          />
          <span className={clsx("font-extrabold text-2xl transition-colors duration-300 hidden md:block", textClass)}>
            Foody
          </span>
        </Link>

        {/* --- KANAN --- */}
        <div className="flex items-center gap-4">
          
          {/* BEFORE LOGIN */}
          {!user ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('/auth')}
                className={clsx(
                  "w-[100px] md:w-[163px] h-10 md:h-12 rounded-[100px] border-2 bg-transparent font-bold text-xs md:text-sm transition-all duration-300 cursor-pointer",
                  isScrolled 
                    ? "text-[#0A0D12] border-gray-300 hover:bg-gray-50" 
                    : "text-white border-neutral-300 hover:bg-white hover:text-[#0A0D12] hover:border-white"
                )}
              >
                Sign In
              </button>
              <button
                onClick={() => navigate('/auth')}
                className={clsx(
                  "w-[100px] md:w-[163px] h-10 md:h-12 rounded-[100px] border-2 bg-transparent font-bold text-xs md:text-sm transition-all duration-300 cursor-pointer hidden md:block",
                  isScrolled 
                    ? "text-[#0A0D12] border-gray-300 hover:bg-gray-50" 
                    : "text-white border-neutral-300 hover:bg-white hover:text-[#0A0D12] hover:border-white"
                )}
              >
                Sign Up
              </button>
            </div>
          ) : (
            /* AFTER LOGIN */
            <div className="flex items-center gap-4 md:gap-6 relative">
              
              {/* Cart Icon */}
              <Link to="/cart" className="relative group">
                <img 
                  src="/cart.png" 
                  alt="Cart" 
                  className={clsx(
                    "w-6 h-6 object-contain transition-all duration-300",
                    isScrolled ? "brightness-0" : "brightness-0 invert" 
                  )} 
                />
                
                {/* UPDATE: Badge Merah Dinamis */}
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full">
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* User Profile Trigger */}
              <div className="relative">
                <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center gap-3 cursor-pointer outline-none"
                >
                  <img
                    src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=random`}
                    alt={user.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-white/20"
                  />
                  <span className={clsx("font-medium text-lg transition-colors duration-300 hidden md:block", textClass)}>
                    {user.name}
                  </span>
                </button>

                {/* FLOATING MENU */}
                {isMenuOpen && (
                  <div className="absolute top-full right-0 mt-4 w-[197px] bg-white rounded-[16px] p-[16px] flex flex-col gap-[12px] shadow-[0px_0px_20px_0px_#CBCACA40] z-50">
                    
                    {/* User Info Mobile */}
                    <div className="flex items-center gap-2 pb-2 border-b border-gray-100 md:hidden">
                       <img
                        src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=random`}
                        alt={user.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <span className="text-sm font-bold text-[#0A0D12] truncate">
                        {user.name}
                      </span>
                    </div>

                    <button 
                      onClick={() => handleNavigate('/profile')}
                      className="flex items-center gap-3 text-sm font-medium text-[#0A0D12] hover:text-primary-100 transition text-left"
                    >
                      <img src="/marker-pin.png" alt="Address" className="w-5 h-5 object-contain" />
                      <span>Delivery Address</span>
                    </button>

                    <button 
                      onClick={() => handleNavigate('/orders')}
                      className="flex items-center gap-3 text-sm font-medium text-[#0A0D12] hover:text-primary-100 transition text-left"
                    >
                      <img src="/myorder_icon.png" alt="Orders" className="w-5 h-5 object-contain" />
                      <span>My Orders</span>
                    </button>

                    <button 
                      onClick={handleLogout}
                      className="flex items-center gap-3 text-sm font-medium text-[#0A0D12] hover:text-red-600 transition text-left"
                    >
                      <img src="/logout.png" alt="Logout" className="w-5 h-5 object-contain" />
                      <span>Logout</span>
                    </button>

                  </div>
                )}
              </div>

            </div>
          )}
        </div>
      </header>

      {/* Backdrop */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-transparent"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  );
}