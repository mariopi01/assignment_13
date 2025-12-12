// // import { useState } from "react";
// // import { Link, useLocation } from "react-router-dom";
// // import { Menu, X, ShoppingCart, User, Utensils } from "lucide-react";
// // import { clsx } from "clsx";

// // export default function Header() {
// //   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
// //   const location = useLocation();

// //   const navItems = [
// //     { name: "Home", path: "/" },
// //     { name: "Category", path: "/category" },
// //     { name: "My Orders", path: "/orders" },
// //   ];

// //   return (
// //     <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm font-sans">
// //       <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        
// //         {/* Logo */}
// //         <Link to="/" className="flex items-center gap-2">
// //           <div className="bg-primary-100 p-1.5 rounded-lg">
// //             <Utensils className="text-white w-5 h-5" />
// //           </div>
// //           <span className="font-extrabold text-xl text-[#0A0D12]">Foody</span>
// //         </Link>

// //         {/* Desktop Nav (Visible on MD+) */}
// //         <nav className="hidden md:flex items-center gap-8">
// //           {navItems.map((item) => (
// //             <Link
// //               key={item.path}
// //               to={item.path}
// //               className={clsx(
// //                 "text-sm font-medium transition-colors hover:text-primary-100",
// //                 location.pathname === item.path ? "text-primary-100 font-bold" : "text-gray-600"
// //               )}
// //             >
// //               {item.name}
// //             </Link>
// //           ))}
// //         </nav>

// //         {/* Desktop Actions */}
// //         <div className="hidden md:flex items-center gap-4">
// //           <Link to="/cart" className="relative p-2 text-gray-600 hover:text-primary-100 transition">
// //             <ShoppingCart size={20} />
// //             {/* Badge count example */}
// //             <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full">2</span>
// //           </Link>
// //           <Link to="/profile" className="p-2 text-gray-600 hover:text-primary-100 transition">
// //             <User size={20} />
// //           </Link>
// //         </div>

// //         {/* Mobile Menu Button (Visible < MD) */}
// //         <button 
// //           className="md:hidden p-2 text-gray-600"
// //           onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
// //         >
// //           {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
// //         </button>
// //       </div>

// //       {/* Mobile Navigation Dropdown */}
// //       {isMobileMenuOpen && (
// //         <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4 shadow-lg absolute w-full left-0">
// //           {navItems.map((item) => (
// //             <Link
// //               key={item.path}
// //               to={item.path}
// //               onClick={() => setIsMobileMenuOpen(false)}
// //               className={clsx(
// //                 "text-sm font-medium py-2",
// //                 location.pathname === item.path ? "text-primary-100" : "text-gray-600"
// //               )}
// //             >
// //               {item.name}
// //             </Link>
// //           ))}
// //           <hr />
// //           <Link to="/cart" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2 text-sm text-gray-600 py-2">
// //             <ShoppingCart size={18} /> My Cart
// //           </Link>
// //           <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2 text-sm text-gray-600 py-2">
// //             <User size={18} /> Profile
// //           </Link>
// //         </div>
// //       )}
// //     </header>
// //   );
// // }

// import { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
// import { clsx } from "clsx";
// import { RootState } from "@/redux/store";
// import { logout } from "@/redux/slices/authSlice"; // Pastikan action logout tersedia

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

//   // --- Dynamic Styles ---
  
//   // Background Header
//   const headerClass = clsx(
//     "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-4 md:px-8 h-20 flex items-center justify-between font-sans",
//     isScrolled 
//       ? "bg-white shadow-[0px_0px_20px_0px_#CBCACA40]" 
//       : "bg-transparent"
//   );

//   // Text Color (White default, Black when scrolled)
//   const textClass = isScrolled ? "text-[#0A0D12]" : "text-white";

//   // Logo Source (Switch between White & Colored/Black version)
//   // Asumsi: foody_logo.png adalah versi berwarna/hitam, foody_logo_white.png adalah versi putih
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
//           <div className="flex items-center gap-[8px]"> {/* gap 8px sesuai request */}
//             {/* Sign In Button */}
//             <button
//               onClick={() => navigate('/auth')}
//               className={clsx(
//                 "w-[163px] h-[48px] rounded-[100px] border-[2px] border-[#D5D7DA] bg-transparent font-bold text-sm transition-all duration-300 cursor-pointer",
//                 // Text color follows scroll state unless hovered
//                 isScrolled ? "text-[#0A0D12] border-gray-300" : "text-white border-[#D5D7DA]",
//                 // Hover effect: Background White, Text Black
//                 "hover:bg-white hover:text-[#0A0D12] hover:border-white"
//               )}
//             >
//               Sign In
//             </button>

//             {/* Sign Up Button */}
//             <button
//               onClick={() => navigate('/auth')}
//               className={clsx(
//                 "w-[163px] h-[48px] rounded-[100px] border-[2px] border-[#D5D7DA] bg-transparent font-bold text-sm transition-all duration-300 cursor-pointer",
//                 isScrolled ? "text-[#0A0D12] border-gray-300" : "text-white border-[#D5D7DA]",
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
//                   // Jika scrolled: normal (hitam/asli). Jika belum: invert colors jadi putih (asumsi icon asli hitam)
//                   isScrolled ? "" : "brightness-0 invert" 
//                 )} 
//               />
//               {/* Optional Badge */}
//               <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full">
//                 2
//               </span>
//             </Link>

//             {/* User Profile */}
//             <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/profile')}>
//               {/* Avatar */}
//               <img
//                 src={user.avatar || "https://ui-avatars.com/api/?name=" + user.name + "&background=random"}
//                 alt={user.name}
//                 className="w-10 h-10 rounded-full object-cover border-2 border-white/20"
//               />
//               {/* User Name */}
//               <span className={clsx("font-medium text-lg transition-colors duration-300", textClass)}>
//                 {user.name}
//               </span>
//             </div>

//             {/* Optional Logout Button (Icon only) */}
//             {/* <button onClick={() => dispatch(logout())} className={textClass}>
//               <LogOut size={20} />
//             </button> */}
//           </div>
//         )}
//       </div>
//     </header>
//   );
// }


import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { clsx } from "clsx";
import { LogOut } from "lucide-react"; // Import icon LogOut
import { RootState } from "@/redux/store";
import { logout } from "@/redux/slices/authSlice";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user } = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/auth"); // Redirect ke halaman login setelah logout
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
                  ? "text-[#0A0D12] border-gray-300" 
                  : "text-white border-neutral-300",
                "hover:bg-white hover:text-[#0A0D12] hover:border-white"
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
                  ? "text-[#0A0D12] border-gray-300" 
                  : "text-white border-neutral-300",
                "hover:bg-white hover:text-[#0A0D12] hover:border-white"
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
                  isScrolled ? "" : "brightness-0 invert" 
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

            {/* Logout Button (Ditambahkan untuk menghilangkan error unused variable) */}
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