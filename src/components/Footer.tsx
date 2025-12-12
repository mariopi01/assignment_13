
// import { Link } from "react-router-dom";

// export default function Footer() {
//   return (
//     <footer className="bg-[#0A0D12] border-t border-gray-800 pt-16 pb-12 font-sans text-[#FDFDFD]">
//       <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        
//         {/* Container Utama: Flex Col (Mobile) -> Flex Row (Desktop) */}
//         <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-0">

//           {/* 1. Grid Kiri (Container Width 380px pada Desktop) */}
//           <div className="w-full md:w-[380px] flex flex-col gap-10 opacity-100">
            
//             {/* a. Logo + Text */}
//             <div className="flex items-center gap-2">
//               {/* Menggunakan logo putih agar terlihat di background gelap */}
//               <img 
//                 src="/foody_logo.png" 
//                 alt="Foody Logo" 
//                 className="w-10 h-10 object-contain" 
//               />
//               <span className="font-extrabold text-2xl text-[#FFFFFF]">
//                 Foody
//               </span>
//             </div>

//             {/* b. Description Text */}
//             <p className="text-base text-[#FDFDFD] leading-relaxed">
//               Enjoy homemade flavors & chef’s signature dishes, freshly prepared every day. Order online or visit our nearest branch.
//             </p>

//             {/* c & d. Social Media */}
//             <div className="flex flex-col gap-4">
//               <span className="font-extrabold text-base text-[#FDFDFD]">
//                 Follow on Social Media
//               </span>
//               <div className="flex items-center gap-4">
//                 {/* Social Icons (Placeholder Images) */}
//                 <img src="/facebook.png" alt="Facebook" className="w-8 h-8 cursor-pointer hover:opacity-80 transition-opacity" />
//                 <img src="/instagram.png" alt="Instagram" className="w-8 h-8 cursor-pointer hover:opacity-80 transition-opacity" />
//                 <img src="/linkedin.png" alt="LinkedIn" className="w-8 h-8 cursor-pointer hover:opacity-80 transition-opacity" />
//                 <img src="/tiktok.png" alt="TikTok" className="w-8 h-8 cursor-pointer hover:opacity-80 transition-opacity" />
//               </div>
//             </div>
//           </div>

//           {/* Container untuk Grid Tengah & Kanan (Agar rapi di mobile/desktop) */}
//           <div className="flex flex-col md:flex-row gap-10 md:gap-[100px]"> 
            
//             {/* 2. Grid Tengah (Container Width 200px pada Desktop) */}
//             <div className="w-full md:w-[200px] items-start flex flex-col gap-5 opacity-100">
//               <h3 className="font-extrabold text-base text-[#FDFDFD]">
//                 Explore
//               </h3>
//               <div className="flex flex-col gap-3">
//                 <Link to="#" className="text-base text-[#FDFDFD] hover:text-[#C12116] transition-colors">All Food</Link>
//                 <Link to="#" className="text-base text-[#FDFDFD] hover:text-[#C12116] transition-colors">Nearby</Link>
//                 <Link to="#" className="text-base text-[#FDFDFD] hover:text-[#C12116] transition-colors">Discount</Link>
//                 <Link to="#" className="text-base text-[#FDFDFD] hover:text-[#C12116] transition-colors">Best Seller</Link>
//                 <Link to="#" className="text-base text-[#FDFDFD] hover:text-[#C12116] transition-colors">Delivery</Link>
//                 <Link to="#" className="text-base text-[#FDFDFD] hover:text-[#C12116] transition-colors">Lunch</Link>
//               </div>
//             </div>

//             {/* 3. Grid Kanan (Container Width 200px pada Desktop) */}
//             <div className="w-full md:w-[200px] flex flex-col gap-5 opacity-100">
//               <h3 className="font-extrabold text-base text-[#FDFDFD]">
//                 Help
//               </h3>
//               <div className="flex flex-col gap-3">
//                 <Link to="#" className="text-base text-[#FDFDFD] hover:text-[#C12116] transition-colors">How to Order</Link>
//                 <Link to="#" className="text-base text-[#FDFDFD] hover:text-[#C12116] transition-colors">Payment Methods</Link>
//                 <Link to="#" className="text-base text-[#FDFDFD] hover:text-[#C12116] transition-colors">Track My Order</Link>
//                 <Link to="#" className="text-base text-[#FDFDFD] hover:text-[#C12116] transition-colors">FAQ</Link>
//                 <Link to="#" className="text-base text-[#FDFDFD] hover:text-[#C12116] transition-colors">Contact Us</Link>
//               </div>
//             </div>

//           </div>

//         </div>

//         {/* Copyright (Opsional) */}
//         <div className="mt-16 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
//           © 2024 Foody. All rights reserved.
//         </div>
//       </div>
//     </footer>
//   );
// }


import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0A0D12] border-t border-gray-800 pt-16 pb-12 font-sans text-[#FDFDFD]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        
        {/* GRID LAYOUT SYSTEM */}
        {/* Mobile: 2 Kolom | Desktop: 3 Kolom */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-y-10 md:gap-0 justify-between">

          {/* 1. GRID KIRI */}
          {/* Mobile: Full Width (col-span-2) | Desktop: 1/3 Width (col-span-1) */}
          <div className="col-span-2 md:col-span-1 w-full md:max-w-[380px] flex flex-col gap-10 opacity-100">
            
            {/* a. Logo + Text */}
            <div className="flex items-center gap-2">
              <img 
                src="/foody_logo.png" 
                alt="Foody Logo" 
                className="w-10 h-10 object-contain" 
              />
              <span className="font-extrabold text-2xl text-[#FFFFFF]">
                Foody
              </span>
            </div>

            {/* b. Description Text */}
            <p className="text-base text-[#FDFDFD] leading-relaxed">
              Enjoy homemade flavors & chef’s signature dishes, freshly prepared every day. Order online or visit our nearest branch.
            </p>

            {/* c & d. Social Media */}
            <div className="flex flex-col gap-4">
              <span className="font-extrabold text-base text-[#FDFDFD]">
                Follow on Social Media
              </span>
              <div className="flex items-center gap-4">
                <img src="/facebook.png" alt="Facebook" className="w-8 h-8 cursor-pointer hover:opacity-80 transition-opacity" />
                <img src="/instagram.png" alt="Instagram" className="w-8 h-8 cursor-pointer hover:opacity-80 transition-opacity" />
                <img src="/linkedin.png" alt="LinkedIn" className="w-8 h-8 cursor-pointer hover:opacity-80 transition-opacity" />
                <img src="/tiktok.png" alt="TikTok" className="w-8 h-8 cursor-pointer hover:opacity-80 transition-opacity" />
              </div>
            </div>
          </div>

          {/* 2. GRID TENGAH */}
          {/* Mobile: 1/2 Width (col-span-1) di Baris 2 | Desktop: 1/3 Width (col-span-1) */}
          {/* Menggunakan md:justify-self-center agar posisi visual lebih seimbang di desktop */}
          <div className="col-span-1 w-full md:max-w-[200px] flex flex-col gap-5 opacity-100 md:justify-self-center">
            <h3 className="font-extrabold text-base text-[#FDFDFD]">
              Explore
            </h3>
            <div className="flex flex-col gap-3">
              <Link to="#" className="text-base text-[#FDFDFD] hover:text-primary-10000 transition-colors">All Food</Link>
              <Link to="#" className="text-base text-[#FDFDFD] hover:text-primary-100 transition-colors">Nearby</Link>
              <Link to="#" className="text-base text-[#FDFDFD] hover:text-primary-100 transition-colors">Discount</Link>
              <Link to="#" className="text-base text-[#FDFDFD] hover:text-primary-100 transition-colors">Best Seller</Link>
              <Link to="#" className="text-base text-[#FDFDFD] hover:text-primary-100 transition-colors">Delivery</Link>
              <Link to="#" className="text-base text-[#FDFDFD] hover:text-primary-100 transition-colors">Lunch</Link>
            </div>
          </div>

          {/* 3. GRID KANAN */}
          {/* Mobile: 1/2 Width (col-span-1) di Baris 2 | Desktop: 1/3 Width (col-span-1) */}
          <div className="col-span-1 w-full md:max-w-[200px] flex flex-col gap-5 opacity-100 md:justify-self-end">
            <h3 className="font-extrabold text-base text-[#FDFDFD]">
              Help
            </h3>
            <div className="flex flex-col gap-3">
              <Link to="#" className="text-base text-[#FDFDFD] hover:text-primary-100 transition-colors">How to Order</Link>
              <Link to="#" className="text-base text-[#FDFDFD] hover:text-primary-100 transition-colors">Payment Methods</Link>
              <Link to="#" className="text-base text-[#FDFDFD] hover:text-primary-100 transition-colors">Track My Order</Link>
              <Link to="#" className="text-base text-[#FDFDFD] hover:text-primary-100 transition-colors">FAQ</Link>
              <Link to="#" className="text-base text-[#FDFDFD] hover:text-primary-100 transition-colors">Contact Us</Link>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-16 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
          © 2025 Foody. All rights reserved.
        </div>
      </div>
    </footer>
  );
}