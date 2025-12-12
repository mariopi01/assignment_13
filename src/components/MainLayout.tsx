// import { useState } from "react";
// import { Outlet, Link, useLocation } from "react-router-dom";
// import { Menu, X, ShoppingCart, User, Utensils } from "lucide-react";
// import { clsx } from "clsx";

// export default function MainLayout() {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const location = useLocation();

//   const navItems = [
//     { name: "Home", path: "/" },
//     { name: "Category", path: "/category" },
//     { name: "My Orders", path: "/orders" },
//   ];

//   return (
//     <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
      
//       {/* --- HEADER --- */}
//       <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
//         <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          
//           {/* Logo */}
//           <Link to="/" className="flex items-center gap-2">
//             <div className="bg-primary-100 p-1.5 rounded-lg">
//               <Utensils className="text-white w-5 h-5" />
//             </div>
//             <span className="font-extrabold text-xl text-[#0A0D12]">Foody</span>
//           </Link>

//           {/* Desktop Nav (Visible on MD+) */}
//           <nav className="hidden md:flex items-center gap-8">
//             {navItems.map((item) => (
//               <Link
//                 key={item.path}
//                 to={item.path}
//                 className={clsx(
//                   "text-sm font-medium transition-colors hover:text-primary-100",
//                   location.pathname === item.path ? "text-primary-100 font-bold" : "text-gray-600"
//                 )}
//               >
//                 {item.name}
//               </Link>
//             ))}
//           </nav>

//           {/* Desktop Actions */}
//           <div className="hidden md:flex items-center gap-4">
//             <Link to="/cart" className="relative p-2 text-gray-600 hover:text-primary-100 transition">
//               <ShoppingCart size={20} />
//               {/* Badge count example */}
//               <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full">2</span>
//             </Link>
//             <Link to="/profile" className="p-2 text-gray-600 hover:text-primary-100 transition">
//               <User size={20} />
//             </Link>
//           </div>

//           {/* Mobile Menu Button (Visible < MD) */}
//           <button 
//             className="md:hidden p-2 text-gray-600"
//             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//           >
//             {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>

//         {/* Mobile Navigation Dropdown */}
//         {isMobileMenuOpen && (
//           <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4 shadow-lg absolute w-full">
//             {navItems.map((item) => (
//               <Link
//                 key={item.path}
//                 to={item.path}
//                 onClick={() => setIsMobileMenuOpen(false)}
//                 className={clsx(
//                   "text-sm font-medium py-2",
//                   location.pathname === item.path ? "text-primary-100" : "text-gray-600"
//                 )}
//               >
//                 {item.name}
//               </Link>
//             ))}
//             <hr />
//             <Link to="/cart" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2 text-sm text-gray-600 py-2">
//               <ShoppingCart size={18} /> My Cart
//             </Link>
//             <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2 text-sm text-gray-600 py-2">
//               <User size={18} /> Profile
//             </Link>
//           </div>
//         )}
//       </header>

//       {/* --- CONTENT (Outlet) --- */}
//       <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-8 py-6">
//         <Outlet />
//       </main>

//       {/* --- FOOTER --- */}
//       <footer className="bg-white border-t border-gray-200 py-8 mt-auto">
//         <div className="max-w-[1440px] mx-auto px-4 md:px-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
//           <div className="text-sm text-gray-500">
//             © 2024 Foody Inc. All rights reserved.
//           </div>
//           <div className="flex gap-6 text-sm font-medium text-gray-600">
//             <Link to="#" className="hover:text-primary-100">Privacy Policy</Link>
//             <Link to="#" className="hover:text-primary-100">Terms of Service</Link>
//           </div>
//         </div>
//       </footer>

//     </div>
//   );
// }

import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
      <Header />
      
      <main className="flex-1 w-full  mx-auto ">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}