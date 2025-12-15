import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import axios from "axios";
import { Star, MapPin, Share2, Plus, Minus, Loader2 } from "lucide-react";
import { clsx } from "clsx";

import { RootState } from "@/redux/store";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// --- TYPES ---
interface Menu {
  id: number;
  foodName: string;
  price: number;
  type: string;
  image: string;
}

interface Review {
  id: number;
  star: number;
  comment: string;
  createdAt: string;
  user: {
    id: number;
    name: string;
    avatar: string;
  };
}

interface RestaurantDetail {
  id: number;
  name: string;
  star: number;
  averageRating: number;
  place: string;
  coordinates: {
    lat: number;
    long: number;
  };
  logo: string;
  images: string[];
  category: string;
  totalMenus: number;
  totalReviews: number;
  menus: Menu[];
  reviews: Review[];
}

interface RestoResponse {
  success: boolean;
  message: string;
  data: RestaurantDetail;
}

// --- UTILS ---
const formatRupiah = (num: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(num);
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

// Hitung Jarak
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  if (!lat1 || !lon1 || !lat2 || !lon2) return 0;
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

export default function Detail() {
  const { id } = useParams(); // Ambil ID dari URL
  const { token, location } = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // --- STATES ---
  const [menuLimit, setMenuLimit] = useState(8);
  const [reviewLimit, setReviewLimit] = useState(6);
  const [activeMenuFilter, setActiveMenuFilter] = useState<"All" | "food" | "drink">("All");
  
  // Local state untuk tracking quantity per menu (Visual UI Requirement)
  // Record<MenuID, Quantity>
  const [itemQuantities, setItemQuantities] = useState<Record<number, number>>({});

  // --- FETCH DETAIL ---
  const { data: restoData, isLoading } = useQuery({
    queryKey: ["restoDetail", id, menuLimit, reviewLimit],
    queryFn: async () => {
      const response = await axios.get<RestoResponse>(
        `https://restaurant-be-400174736012.asia-southeast2.run.app/api/resto/${id}`,
        {
          params: {
            limitMenu: menuLimit,
            limitReview: reviewLimit,
          },
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
      );
      return response.data;
    },
    enabled: !!id,
  });

  const resto = restoData?.data;

  // --- ADD TO CART MUTATION ---
  const addToCartMutation = useMutation({
    mutationFn: async ({ menuId, quantity }: { menuId: number; quantity: number }) => {
      if (!token) throw new Error("Unauthorized");
      
      const payload = {
        restaurantId: Number(id),
        menuId: menuId,
        quantity: quantity,
      };

      const response = await axios.post(
        `https://restaurant-be-400174736012.asia-southeast2.run.app/api/cart`,
        payload,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return response.data;
    },
    onSuccess: (_, variables) => {
      // Update local quantity state untuk visual change
      setItemQuantities((prev) => ({
        ...prev,
        [variables.menuId]: (prev[variables.menuId] || 0) + variables.quantity
      }));
      // Invalidate cart query agar header cart count update
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: () => {
      alert("Please login to add items to cart");
      navigate("/auth");
    },
  });

  // --- HANDLERS ---
  const handleAddToCart = (menuId: number) => {
    // Tambah 1 item
    addToCartMutation.mutate({ menuId, quantity: 1 });
  };

  const handleMinusQty = (menuId: number) => {
    // Logic visual: kurangi qty. Jika jadi 0, kembali ke tombol Add
    // Note: Ini hanya visual di page Detail sesuai request. Logic hapus item API ada di MyCart.
    setItemQuantities((prev) => {
      const current = prev[menuId] || 0;
      if (current <= 1) {
        const newState = { ...prev };
        delete newState[menuId];
        return newState;
      }
      return { ...prev, [menuId]: current - 1 };
    });
  };

  // Filter Logic
  const filteredMenus = resto?.menus.filter(menu => {
    if (activeMenuFilter === "All") return true;
    return menu.type === activeMenuFilter;
  }) || [];

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="animate-spin w-10 h-10 text-[#C12116]" />
      </div>
    );
  }

  if (!resto) return <div>Restaurant not found</div>;

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans">
      <Header />

      <main className="w-full max-w-[1440px] mx-auto px-4 md:px-8 mt-24 pb-20 flex flex-col gap-10">
        
        {/* --- SECTION 1: IMAGES --- */}
        <section className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[470px]">
          
          {/* Column Kiri: Image 1 (Utama) */}
          <div className="w-full lg:w-[651px] h-[300px] lg:h-full">
             <img 
               src={resto.images[0]} 
               alt="Resto 1" 
               className="w-full h-full object-fill rounded-[16px]"
             />
          </div>

          {/* Column Kanan */}
          <div className="flex flex-col gap-4 flex-1">
            
            {/* Baris 1: Image 2 */}
            <div className="w-full lg:w-[529px] h-[150px] lg:h-[302px]">
              <img 
                 src={resto.images[1] || resto.images[0]} 
                 alt="Resto 2" 
                 className="w-full h-full object-fill rounded-[16px]"
               />
            </div>

            {/* Baris 2: Image 3 & 4 */}
            <div className="flex gap-4">
               <div className="w-1/2 lg:w-[254.5px] h-[100px] lg:h-[148px]">
                 <img 
                   src={resto.images[2] || resto.images[0]} 
                   alt="Resto 3" 
                   className="w-full h-full object-fill rounded-[16px]"
                 />
               </div>
               <div className="w-1/2 lg:w-[254.5px] h-[100px] lg:h-[148px]">
                 <img 
                   src={resto.images[3] || resto.images[0]} 
                   alt="Resto 4" 
                   className="w-full h-full object-fill rounded-[16px]"
                 />
               </div>
            </div>

          </div>
        </section>

        {/* --- SECTION 2: HEADER INFO --- */}
        <section className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div className="flex items-center gap-6">
            {/* Logo */}
            <img 
              src={resto.logo} 
              alt={resto.name} 
              className="w-[120px] h-[120px] rounded-[100px] object-fill border border-gray-100 shadow-sm"
            />
            
            {/* Info Text */}
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-extrabold text-[#0A0D12]">
                {resto.name}
              </h1>
              
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star size={20} fill="currentColor" />
                  <span className="text-xl font-bold text-[#0A0D12]">
                    {resto.averageRating}
                  </span>
                </div>
                <span className="text-gray-400">•</span>
                <span className="text-lg text-gray-500">
                  {resto.place}
                </span>
                <span className="text-gray-400">•</span>
                <div className="flex items-center gap-1 text-[#C12116] font-semibold">
                  <MapPin size={18} />
                  <span>
                    {calculateDistance(location?.lat || 0, location?.long || 0, resto.coordinates.lat, resto.coordinates.long)} km
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Share Button */}
          <button className="flex items-center justify-center gap-2 w-[140px] h-[44px] rounded-full border border-neutral-300 hover:bg-gray-50 transition">
             <Share2 size={18} className="text-[#0A0D12]" />
             <span className="font-bold text-[#0A0D12]">Share</span>
          </button>

        </section>

        {/* --- SECTION 3: MENU --- */}
        <section className="flex flex-col gap-6">
           
           <h2 className="text-3xl font-extrabold text-[#0A0D12]">Menu</h2>

           {/* Filter Buttons */}
           <div className="flex gap-2">
              {(["All", "food", "drink"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setActiveMenuFilter(type)}
                  className={clsx(
                    "w-[98px] h-[46px] rounded-[100px] font-bold text-sm border transition-colors flex items-center justify-center capitalize",
                    activeMenuFilter === type 
                      ? "bg-[#0A0D12] text-white border-[#0A0D12]" 
                      : "bg-white text-[#0A0D12] border-neutral-300 hover:bg-gray-50"
                  )}
                >
                  {type === "food" ? "Food" : type === "drink" ? "Drink" : "All Menu"}
                </button>
              ))}
           </div>

           {/* Menu Grid */}
           {/* Desktop: 4 kolom, Mobile: 2 kolom */}
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {filteredMenus.map((menu) => {
                const qty = itemQuantities[menu.id] || 0;

                return (
                  <div key={menu.id} className="w-full h-[379px] rounded-[16px] shadow-[0px_0px_20px_0px_#CBCACA40] bg-white flex flex-col">
                    
                    {/* a. Menu Image */}
                    <div className="w-full h-[285px] relative">
                      <img 
                        src={menu.image} 
                        alt={menu.foodName} 
                        className="w-full h-full object-fill rounded-t-[16px]"
                      />
                    </div>

                    {/* Bottom Content */}
                    <div className="flex-1 px-4 py-3 flex items-end justify-between">
                       
                       {/* b. Food Name & Price */}
                       <div className="flex flex-col gap-1">
                          <span className="font-bold text-md text-[#0A0D12] line-clamp-1" title={menu.foodName}>
                            {menu.foodName}
                          </span>
                          <span className="font-extrabold text-lg text-[#0A0D12]">
                            {formatRupiah(menu.price)}
                          </span>
                       </div>

                       {/* c. Add Button / Quantity Controls */}
                       {qty === 0 ? (
                         <button 
                           onClick={() => handleAddToCart(menu.id)}
                           disabled={addToCartMutation.isPending}
                           className="w-[79px] h-[40px] bg-[#C12116] rounded-[100px] text-white font-bold text-sm hover:bg-red-700 transition flex items-center justify-center"
                         >
                           {addToCartMutation.isPending ? <Loader2 className="animate-spin w-4 h-4"/> : "Add"}
                         </button>
                       ) : (
                         <div className="flex items-center gap-2 bg-gray-100 rounded-[100px] p-1">
                           <button 
                             onClick={() => handleMinusQty(menu.id)}
                             className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-[#C12116] hover:bg-gray-50"
                           >
                             <Minus size={16} />
                           </button>
                           
                           <span className="font-bold text-[#0A0D12] text-sm w-4 text-center">
                             {qty}
                           </span>

                           <button 
                             onClick={() => handleAddToCart(menu.id)}
                             disabled={addToCartMutation.isPending}
                             className="w-8 h-8 rounded-full bg-[#C12116] flex items-center justify-center text-white hover:bg-red-700"
                           >
                             {addToCartMutation.isPending ? <Loader2 className="animate-spin w-3 h-3"/> : <Plus size={16} />}
                           </button>
                         </div>
                       )}

                    </div>
                  </div>
                );
              })}
           </div>

           {/* 4. Show More Button */}
           {resto.totalMenus > menuLimit && (
             <div className="flex justify-center mt-4">
               <button 
                 onClick={() => setMenuLimit(prev => prev + 8)}
                 className="w-[160px] h-[48px] rounded-[100px] border border-neutral-300 font-bold text-[#0A0D12] hover:bg-gray-50 flex items-center justify-center gap-2"
               >
                 Show More
               </button>
             </div>
           )}

        </section>

        {/* --- SECTION 4: REVIEW --- */}
        <section className="flex flex-col gap-6">
           
           <h2 className="text-3xl font-extrabold text-[#0A0D12]">Review</h2>
           
           <div className="flex items-center gap-2">
             <Star size={24} className="fill-yellow-400 text-yellow-400" />
             <span className="text-2xl font-extrabold text-[#0A0D12]">
               {resto.averageRating}
             </span>
             <span className="text-xl font-medium text-gray-500">
               ({resto.totalReviews} Ulasan)
             </span>
           </div>

           {/* Review Grid */}
           {/* Desktop: 2 kolom, Mobile: 1 kolom */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {resto.reviews.map((review) => (
                <div 
                  key={review.id} 
                  className="w-full md:w-[590px] h-[204px] rounded-[16px] p-[16px] bg-white border border-gray-100 shadow-sm flex gap-4"
                >
                  {/* a. Avatar */}
                  <img 
                    src={review.user.avatar} 
                    alt={review.user.name} 
                    className="w-[64px] h-[64px] rounded-full object-fill bg-gray-100"
                  />

                  <div className="flex flex-col gap-1">
                    {/* b. Name */}
                    <span className="text-lg font-extrabold text-[#0A0D12]">
                      {review.user.name}
                    </span>
                    
                    {/* c. Date */}
                    <span className="text-md text-gray-500 mb-2">
                      {formatDate(review.createdAt)}
                    </span>

                    {/* d. Star */}
                    <div className="flex gap-1 mb-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          size={16} 
                          className={clsx(
                            i < review.star ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"
                          )} 
                        />
                      ))}
                    </div>

                    {/* e. Comment */}
                    <p className="text-md text-[#0A0D12] line-clamp-2">
                      {review.comment}
                    </p>
                  </div>
                </div>
              ))}
           </div>

           {/* 4. Show More Reviews */}
           {resto.totalReviews > reviewLimit && (
             <div className="flex justify-center mt-4">
               <button 
                 onClick={() => setReviewLimit(prev => prev + 6)}
                 className="w-[160px] h-[48px] rounded-[100px] border border-neutral-300 font-bold text-[#0A0D12] hover:bg-gray-50 flex items-center justify-center gap-2"
               >
                 Show More
               </button>
             </div>
           )}

        </section>

      </main>

      <Footer />
    </div>
  );
}