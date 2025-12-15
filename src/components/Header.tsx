
// import { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
// import { clsx } from "clsx";
// import { LogOut } from "lucide-react"; // Import icon LogOut
// import { RootState } from "@/redux/store";
// import { logout } from "@/redux/slices/authSlice";

// export default function Header() {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const { user } = useSelector((state: RootState) => state.auth);
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   // Handle Scroll Effect
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const handleLogout = () => {
//     dispatch(logout());
//     navigate("/auth"); // Redirect ke halaman login setelah logout
//   };

//   // --- Dynamic Styles ---
  
//   // Background Header
//   const headerClass = clsx(
//     "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-4 md:px-8 h-20 flex items-center justify-between font-sans",
//     isScrolled 
//       ? "bg-white shadow-[0px_0px_20px_0px_#CBCACA40]" 
//       : "bg-transparent"
//   );

//   // Text Color
//   const textClass = isScrolled ? "text-[#0A0D12]" : "text-white";

//   // Logo Source
//   const logoSrc = isScrolled ? "/foody_logo.png" : "/foody_logo_white.png";

//   return (
//     <header className={headerClass}>
      
//       {/* --- KIRI: Logo + Text --- */}
//       <Link to="/" className="flex items-center gap-2">
//         <img 
//           src={logoSrc} 
//           alt="Foody Logo" 
//           className="w-8 h-8 object-contain transition-opacity duration-300" 
//         />
//         <span className={clsx("font-extrabold text-2xl transition-colors duration-300", textClass)}>
//           Foody
//         </span>
//       </Link>

//       {/* --- KANAN --- */}
//       <div className="flex items-center gap-4">
        
//         {/* BEFORE LOGIN */}
//         {!user ? (
//           <div className="flex items-center gap-2">
//             {/* Sign In Button */}
//             <button
//               onClick={() => navigate('/auth')}
//               className={clsx(
//                 "w-[163px] h-12 rounded-[100px] border-2 bg-transparent font-bold text-sm transition-all duration-300 cursor-pointer",
//                 isScrolled 
//                   ? "text-[#0A0D12] border-gray-300" 
//                   : "text-white border-neutral-300",
//                 "hover:bg-white hover:text-[#0A0D12] hover:border-white"
//               )}
//             >
//               Sign In
//             </button>

//             {/* Sign Up Button */}
//             <button
//               onClick={() => navigate('/auth')}
//               className={clsx(
//                 "w-[163px] h-12 rounded-[100px] border-2 bg-transparent font-bold text-sm transition-all duration-300 cursor-pointer",
//                 isScrolled 
//                   ? "text-[#0A0D12] border-gray-300" 
//                   : "text-white border-neutral-300",
//                 "hover:bg-white hover:text-[#0A0D12] hover:border-white"
//               )}
//             >
//               Sign Up
//             </button>
//           </div>
//         ) : (
//           /* AFTER LOGIN */
//           <div className="flex items-center gap-6">
            
//             {/* Cart Icon */}
//             <Link to="/cart" className="relative group">
//               <img 
//                 src="/cart.png" 
//                 alt="Cart" 
//                 className={clsx(
//                   "w-6 h-6 object-contain transition-all duration-300",
//                   isScrolled ? "" : "brightness-0 invert" 
//                 )} 
//               />
//               <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full">
//                 2
//               </span>
//             </Link>

//             {/* User Profile */}
//             <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/profile')}>
//               <img
//                 src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=random`}
//                 alt={user.name}
//                 className="w-10 h-10 rounded-full object-cover border-2 border-white/20"
//               />
//               <span className={clsx("font-medium text-lg transition-colors duration-300", textClass)}>
//                 {user.name}
//               </span>
//             </div>

//             {/* Logout Button (Ditambahkan untuk menghilangkan error unused variable) */}
//             <button 
//               onClick={handleLogout} 
//               className={clsx("p-2 rounded-full hover:bg-black/5 transition-colors", textClass)}
//               title="Logout"
//             >
//               <LogOut size={20} />
//             </button>
//           </div>
//         )}
//       </div>
//     </header>
//   );
// }


import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom"; // Import useLocation
import { useSelector, useDispatch } from "react-redux";
import { clsx } from "clsx";
import { LogOut } from "lucide-react";
import { RootState } from "@/redux/store";
import { logout } from "@/redux/slices/authSlice";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user } = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();
  const location = useLocation(); // Hook untuk mendeteksi halaman aktif
  const dispatch = useDispatch();

  // Cek apakah halaman saat ini adalah Home
  const isHomePage = location.pathname === "/";

  // Handle Scroll Effect & Page Change Logic
  useEffect(() => {
    // 1. Jika BUKAN halaman Home, paksa style "scrolled" (Background Putih)
    if (!isHomePage) {
      setIsScrolled(true);
      return; // Hentikan di sini, tidak perlu event listener scroll
    }

    // 2. Jika halaman Home, gunakan logika scroll (Transparan -> Putih)
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    // Jalankan sekali saat mount/pindah ke Home untuk cek posisi scroll
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]); // Effect dijalankan ulang saat isHomePage berubah

  const handleLogout = () => {
    dispatch(logout());
    navigate("/auth");
  };

  // --- Dynamic Styles ---
  
  // Background Header
  const headerClass = clsx(
    "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-4 md:px-8 h-20 flex items-center justify-between font-sans",
    isScrolled 
      ? "bg-white shadow-[0px_0px_20px_0px_#CBCACA40]" 
      : "bg-transparent"
  );

  // Text Color
  const textClass = isScrolled ? "text-[#0A0D12]" : "text-white";

  // Logo Source
  const logoSrc = isScrolled ? "/foody_logo.png" : "/foody_logo_white.png";

  return (
    <header className={headerClass}>
      
      {/* --- KIRI: Logo + Text --- */}
      <Link to="/" className="flex items-center gap-2">
        <img 
          src={logoSrc} 
          alt="Foody Logo" 
          className="w-8 h-8 object-contain transition-opacity duration-300" 
        />
        <span className={clsx("font-extrabold text-2xl transition-colors duration-300", textClass)}>
          Foody
        </span>
      </Link>

      {/* --- KANAN --- */}
      <div className="flex items-center gap-4">
        
        {/* BEFORE LOGIN */}
        {!user ? (
          <div className="flex items-center gap-2">
            {/* Sign In Button */}
            <button
              onClick={() => navigate('/auth')}
              className={clsx(
                "w-[163px] h-12 rounded-[100px] border-2 bg-transparent font-bold text-sm transition-all duration-300 cursor-pointer",
                isScrolled 
                  ? "text-[#0A0D12] border-gray-300 hover:bg-gray-50" 
                  : "text-white border-neutral-300 hover:bg-white hover:text-[#0A0D12] hover:border-white"
              )}
            >
              Sign In
            </button>

            {/* Sign Up Button */}
            <button
              onClick={() => navigate('/auth')}
              className={clsx(
                "w-[163px] h-12 rounded-[100px] border-2 bg-transparent font-bold text-sm transition-all duration-300 cursor-pointer",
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
          <div className="flex items-center gap-6">
            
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
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full">
                2
              </span>
            </Link>

            {/* User Profile */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/profile')}>
              <img
                src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=random`}
                alt={user.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-white/20"
              />
              <span className={clsx("font-medium text-lg transition-colors duration-300", textClass)}>
                {user.name}
              </span>
            </div>

            {/* Logout Button */}
            <button 
              onClick={handleLogout} 
              className={clsx("p-2 rounded-full hover:bg-black/5 transition-colors", textClass)}
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}