
// import { useState, useEffect } from "react";
// import { Search, Star, MapPin } from "lucide-react";
// import { clsx } from "clsx";
// import { useQuery } from "@tanstack/react-query";
// import { useSelector } from "react-redux";
// import axios from "axios";
// import { RootState } from "@/redux/store";

// // --- TYPES ---
// interface SampleMenu {
//   id: number;
//   foodName: string;
//   price: number;
//   type: string;
//   image: string;
// }

// interface Restaurant {
//   id: number;
//   name: string;
//   star: number;
//   place: string;
//   lat: number;
//   long: number;
//   logo: string;
//   images: string[];
//   category: string;
//   reviewCount: number;
//   sampleMenus: SampleMenu[];
//   isFrequentlyOrdered: boolean;
// }

// interface RecommendationResponse {
//   success: boolean;
//   message: string;
//   data: {
//     recommendations: Restaurant[];
//   };
// }

// // --- UTILS: Calculate Distance ---
// const USER_LAT = -6.1754;
// const USER_LONG = 106.8272;

// function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
//   const R = 6371; 
//   const dLat = (lat2 - lat1) * (Math.PI / 180);
//   const dLon = (lon2 - lon1) * (Math.PI / 180);
//   const a =
//     Math.sin(dLat / 2) * Math.sin(dLat / 2) +
//     Math.cos(lat1 * (Math.PI / 180)) *
//       Math.cos(lat2 * (Math.PI / 180)) *
//       Math.sin(dLon / 2) *
//       Math.sin(dLon / 2);
//   const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//   const d = R * c; 
//   return d.toFixed(1);
// }

// // --- STATIC DATA ---
// const categories = [
//   { name: "All restaurant", icon: "/icon_all_restaurant.png" },
//   { name: "Nearby", icon: "/icon_nearby.png" },
//   { name: "Discount", icon: "/icon_discount.png" },
//   { name: "Best Seller", icon: "/icon_bestseller.png" },
//   { name: "Delivery", icon: "/icon_delivery.png" },
//   { name: "Lunch", icon: "/icon_lunch.png" },
// ];

// export default function Home() {
//   const [currentHero, setCurrentHero] = useState(0);
//   const [visibleCount, setVisibleCount] = useState(5); // Default show 5 items
//   const heroImages = ["/hero1.png", "/hero2.png"];
  
//   const { token } = useSelector((state: RootState) => state.auth);

//   // --- FETCH RECOMMENDED RESTAURANTS ---
//   const { data: recommendedData, isLoading } = useQuery({
//     queryKey: ["recommendedResto"],
//     queryFn: async () => {
//       const headers = token ? { Authorization: `Bearer ${token}` } : {};
//       const response = await axios.get<RecommendationResponse>(
//         "https://restaurant-be-400174736012.asia-southeast2.run.app/api/resto/recommended",
//         { headers }
//       );
//       return response.data;
//     },
//   });

//   // Derived State untuk Data
//   const recommendations = recommendedData?.data?.recommendations || [];
//   const displayedData = recommendations.slice(0, visibleCount);
//   const hasMore = visibleCount < recommendations.length;

//   const handleShowMore = () => {
//     // Tambah 6 item lagi saat diklik (agar tetap rapi di grid 3 kolom desktop)
//     setVisibleCount((prev) => prev + 6);
//   };

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentHero((prev) => (prev + 1) % heroImages.length);
//     }, 5000); 
//     return () => clearInterval(interval);
//   }, [heroImages.length]);

//   return (
//     <div className="flex flex-col min-h-screen w-full font-sans bg-gray-50 pb-20">
      
//       {/* --- HERO SECTION --- */}
//       <section className="relative w-full h-[600px] md:h-[800px] flex items-center justify-center overflow-hidden">
//         {heroImages.map((img, index) => (
//           <div
//             key={img}
//             className={clsx(
//               "absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out",
//               index === currentHero ? "opacity-100" : "opacity-0"
//             )}
//             style={{ backgroundImage: `url(${img})` }}
//           >
//             <div className="absolute inset-0 bg-black/40" />
//           </div>
//         ))}

//         <div className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-[90%] md:max-w-none">
//           <h1 className="font-extrabold text-3xl md:text-6xl text-white mb-4 drop-shadow-md leading-tight">
//             Explore Culinary Experiences
//           </h1>
//           <p className="font-medium text-sm md:text-lg text-white mb-8 drop-shadow-sm max-w-2xl">
//             Search and refine your choice to discover the perfect restaurant.
//           </p>

//           <div className="w-full max-w-[604px] h-14 bg-white rounded-full flex items-center px-6 py-2 gap-1.5 shadow-lg transition-transform hover:scale-[1.02]">
//             <Search className="text-[#535862] w-5 h-5 shrink-0" />
//             <input 
//               type="text" 
//               placeholder="Search restaurants..." 
//               className="flex-1 w-full h-full bg-transparent border-none outline-none text-[#535862] placeholder-[#535862] text-sm md:text-base font-medium truncate"
//             />
//           </div>
//         </div>
//       </section>

//       {/* --- CATEGORY FILTER SECTION --- */}
//       <section className="w-full max-w-[1440px] mx-auto px-4 pt-8 md:px-8 mt-4">
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8 justify-items-center">
//           {categories.map((cat, index) => (
//             <div 
//               key={index} 
//               className="w-[161px] h-[138px] flex flex-col items-center gap-2 cursor-pointer group"
//             >
//               <div className="w-[161px] h-[100px] bg-white rounded-2xl p-2 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1 shadow-[0px_0px_20px_0px_#CBCACA40]">
//                 <img src={cat.icon} alt={cat.name} className="w-12 h-12 object-contain" />
//               </div>
//               <span className="font-medium text-sm text-[#0A0D12] text-center whitespace-nowrap">
//                 {cat.name}
//               </span>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* --- RECOMMENDED SECTION --- */}
//       <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 mt-4 mb-10">
        
//         {/* Header Section */}
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-[#0A0D12] font-extrabold text-2xl md:text-3xl">
//             Recommended
//           </h2>
//           <button className="text-primary-100 font-extrabold text-lg hover:underline">
//             See All
//           </button>
//         </div>

//         {/* Loading State */}
//         {isLoading && (
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
//             {[1, 2, 3].map((i) => (
//               <div key={i} className="h-[152px] bg-gray-200 rounded-2xl"></div>
//             ))}
//           </div>
//         )}

//         {/* Restaurant Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {displayedData.map((resto) => (
            
//             <div 
//               key={resto.id}
//               className="relative w-full h-[152px] bg-white rounded-2xl p-4 flex gap-3 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
//             >
              
//               {/* Kiri: Logo */}
//               <img 
//                 src={resto.logo} 
//                 alt={resto.name}
//                 className="w-[120px] h-[120px] rounded-xl object-cover shrink-0 bg-gray-100"
//               />

//               {/* Kanan: Info */}
//               <div className="flex flex-col justify-center gap-1.5 flex-1 min-w-0">
//                 <h3 className="font-bold text-lg text-[#0A0D12] truncate">
//                   {resto.name}
//                 </h3>

//                 <div className="flex items-center gap-1 text-yellow-500">
//                   <Star size={16} fill="currentColor" />
//                   <span className="text-sm font-bold text-[#0A0D12] pt-0.5">
//                     {resto.star}
//                   </span>
//                 </div>

//                 <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
//                   <MapPin size={14} />
//                   <span className="truncate max-w-[100px]">
//                     {resto.place}
//                   </span>
//                   <span className="text-gray-300">•</span>
//                   <span className="text-primary-100 font-semibold">
//                     {calculateDistance(USER_LAT, USER_LONG, resto.lat, resto.long)} km
//                   </span>
//                 </div>
//               </div>

//             </div>
//           ))}
//         </div>

//         {/* --- BUTTON SHOW MORE --- */}
//         {/* Tampil jika data masih ada sisa */}
//         {hasMore && (
//           <div className="flex justify-center mt-8">
//             <button 
//               onClick={handleShowMore}
//               className="w-40 h-12 rounded-[100px] border border-neutral-300 bg-white flex items-center justify-center gap-2 p-2 font-bold text-md text-[#0A0D12] hover:bg-gray-50 transition cursor-pointer"
//             >
//               Show More
//             </button>
//           </div>
//         )}

//       </section>

//     </div>
//   );
// }


import { useState, useEffect } from "react";
import { Search, Star, MapPin } from "lucide-react";
import { clsx } from "clsx";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import axios from "axios";
import { RootState } from "@/redux/store";

// --- TYPES ---
interface SampleMenu {
  id: number;
  foodName: string;
  price: number;
  type: string;
  image: string;
}

interface Restaurant {
  id: number;
  name: string;
  star: number;
  place: string;
  lat: number;
  long: number;
  logo: string;
  images: string[];
  category: string;
  reviewCount: number;
  sampleMenus: SampleMenu[];
  isFrequentlyOrdered: boolean;
}

interface RecommendationResponse {
  success: boolean;
  message: string;
  data: {
    recommendations: Restaurant[];
  };
}

// --- UTILS: Calculate Distance ---
const USER_LAT = -6.1754;
const USER_LONG = 106.8272;

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; 
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; 
  return d.toFixed(1);
}

// --- STATIC DATA ---
const categories = [
  { name: "All restaurant", icon: "/icon_all_restaurant.png" },
  { name: "Nearby", icon: "/icon_nearby.png" },
  { name: "Discount", icon: "/icon_discount.png" },
  { name: "Best Seller", icon: "/icon_bestseller.png" },
  { name: "Delivery", icon: "/icon_delivery.png" },
  { name: "Lunch", icon: "/icon_lunch.png" },
];

export default function Home() {
  const [currentHero, setCurrentHero] = useState(0);
  const [visibleCount, setVisibleCount] = useState(5); // Default show 5 items
  const heroImages = ["/hero1.png", "/hero2.png"];
  
  const { token } = useSelector((state: RootState) => state.auth);

  // --- FETCH RECOMMENDED RESTAURANTS ---
  const { data: recommendedData, isLoading } = useQuery({
    queryKey: ["recommendedResto"],
    queryFn: async () => {
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const response = await axios.get<RecommendationResponse>(
        "https://restaurant-be-400174736012.asia-southeast2.run.app/api/resto/recommended",
        { headers }
      );
      return response.data;
    },
  });

  // Derived State untuk Data
  const recommendations = recommendedData?.data?.recommendations || [];
  const displayedData = recommendations.slice(0, visibleCount);
  const hasMore = visibleCount < recommendations.length;

  const handleShowMore = () => {
    // Tambah 6 item lagi saat diklik (agar tetap rapi di grid 3 kolom desktop)
    setVisibleCount((prev) => prev + 6);
  };

  // FUNGSI BARU: Menampilkan semua data
  const handleSeeAll = () => {
    setVisibleCount(recommendations.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 5000); 
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <div className="flex flex-col min-h-screen w-full font-sans bg-gray-50 pb-20">
      
      {/* --- HERO SECTION --- */}
      <section className="relative w-full h-[600px] md:h-[800px] flex items-center justify-center overflow-hidden">
        {heroImages.map((img, index) => (
          <div
            key={img}
            className={clsx(
              "absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out",
              index === currentHero ? "opacity-100" : "opacity-0"
            )}
            style={{ backgroundImage: `url(${img})` }}
          >
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}

        <div className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-[90%] md:max-w-none">
          <h1 className="font-extrabold text-3xl md:text-6xl text-white mb-4 drop-shadow-md leading-tight">
            Explore Culinary Experiences
          </h1>
          <p className="font-medium text-sm md:text-lg text-white mb-8 drop-shadow-sm max-w-2xl">
            Search and refine your choice to discover the perfect restaurant.
          </p>

          <div className="w-full max-w-[604px] h-14 bg-white rounded-full flex items-center px-6 py-2 gap-1.5 shadow-lg transition-transform hover:scale-[1.02]">
            <Search className="text-[#535862] w-5 h-5 shrink-0" />
            <input 
              type="text" 
              placeholder="Search restaurants..." 
              className="flex-1 w-full h-full bg-transparent border-none outline-none text-[#535862] placeholder-[#535862] text-sm md:text-base font-medium truncate"
            />
          </div>
        </div>
      </section>

      {/* --- CATEGORY FILTER SECTION --- */}
      <section className="w-full max-w-[1440px] mx-auto px-4 pt-8 md:px-8 mt-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8 justify-items-center">
          {categories.map((cat, index) => (
            <div 
              key={index} 
              className="w-[161px] h-[138px] flex flex-col items-center gap-2 cursor-pointer group"
            >
              <div className="w-[161px] h-[100px] bg-white rounded-2xl p-2 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1 shadow-[0px_0px_20px_0px_#CBCACA40]">
                <img src={cat.icon} alt={cat.name} className="w-12 h-12 object-contain" />
              </div>
              <span className="font-medium text-sm text-[#0A0D12] text-center whitespace-nowrap">
                {cat.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* --- RECOMMENDED SECTION --- */}
      <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 mt-4 mb-10">
        
        {/* Header Section */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-[#0A0D12] font-extrabold text-2xl md:text-3xl">
            Recommended
          </h2>
          {/* TOMBOL SEE ALL: Ditambahkan onClick */}
          <button 
            onClick={handleSeeAll}
            className="text-primary-100 font-extrabold text-lg hover:underline cursor-pointer"
          >
            See All
          </button>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-[152px] bg-gray-200 rounded-2xl"></div>
            ))}
          </div>
        )}

        {/* Restaurant Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayedData.map((resto) => (
            
            <div 
              key={resto.id}
              className="relative w-full h-[152px] bg-white rounded-2xl p-4 flex gap-3 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
            >
              
              {/* Kiri: Logo */}
              <img 
                src={resto.logo} 
                alt={resto.name}
                className="w-[120px] h-[120px] rounded-xl object-cover shrink-0 bg-gray-100"
              />

              {/* Kanan: Info */}
              <div className="flex flex-col justify-center gap-1.5 flex-1 min-w-0">
                <h3 className="font-bold text-lg text-[#0A0D12] truncate">
                  {resto.name}
                </h3>

                <div className="flex items-center gap-1 text-yellow-500">
                  <Star size={16} fill="currentColor" />
                  <span className="text-sm font-bold text-[#0A0D12] pt-0.5">
                    {resto.star}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
                  <MapPin size={14} />
                  <span className="truncate max-w-[100px]">
                    {resto.place}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-primary-100 font-semibold">
                    {calculateDistance(USER_LAT, USER_LONG, resto.lat, resto.long)} km
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* --- BUTTON SHOW MORE --- */}
        {/* Tampil jika data masih ada sisa */}
        {hasMore && (
          <div className="flex justify-center mt-8">
            <button 
              onClick={handleShowMore}
              className="w-40 h-12 rounded-[100px] border border-neutral-300 bg-white flex items-center justify-center gap-2 p-2 font-bold text-md text-[#0A0D12] hover:bg-gray-50 transition cursor-pointer"
            >
              Show More
            </button>
          </div>
        )}

      </section>

    </div>
  );
}