// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import axios from "axios";
// import { ChevronRight, Minus, Plus, Loader2, Trash2 } from "lucide-react";
// import { clsx } from "clsx";

// import { RootState } from "@/redux/store";
// import Header from "@/components/Header"; // Pastikan path sesuai
// import Footer from "@/components/Footer"; // Pastikan path sesuai

// // --- TYPES ---
// interface CartItem {
//   id: number;
//   menu: {
//     id: number;
//     foodName: string;
//     price: number;
//     type: string;
//     image: string;
//   };
//   quantity: number;
//   itemTotal: number;
// }

// interface CartGroup {
//   restaurant: {
//     id: number;
//     name: string;
//     logo: string;
//   };
//   items: CartItem[];
//   subtotal: number;
// }

// interface CartResponse {
//   success: boolean;
//   message: string;
//   data: {
//     cart: CartGroup[];
//     summary: {
//       totalItems: number;
//       totalPrice: number;
//       restaurantCount: number;
//     };
//   };
// }

// // --- API CONFIG ---
// const API_BASE_URL = "https://restaurant-be-400174736012.asia-southeast2.run.app/api";

// export default function MyCart() {
//   const { token } = useSelector((state: RootState) => state.auth);
//   const queryClient = useQueryClient();
//   const navigate = useNavigate();

//   // Helper Headers
//   const getHeaders = () => ({
//     headers: { Authorization: `Bearer ${token}` },
//   });

//   // --- 1. FETCH CART ---
//   const { data: cartData, isLoading, isError } = useQuery({
//     queryKey: ["cart"],
//     queryFn: async () => {
//       if (!token) return null;
//       const response = await axios.get<CartResponse>(`${API_BASE_URL}/cart`, getHeaders());
//       return response.data;
//     },
//     enabled: !!token, // Hanya fetch jika token ada
//   });

//   // --- 2. UPDATE QUANTITY MUTATION ---
//   const updateMutation = useMutation({
//     mutationFn: async ({ id, quantity }: { id: number; quantity: number }) => {
//       const response = await axios.put(
//         `${API_BASE_URL}/cart/${id}`,
//         { quantity },
//         getHeaders()
//       );
//       return response.data;
//     },
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["cart"] }); // Refresh data
//     },
//   });

//   // --- 3. DELETE ITEM MUTATION ---
//   const deleteMutation = useMutation({
//     mutationFn: async (id: number) => {
//       const response = await axios.delete(`${API_BASE_URL}/cart/${id}`, getHeaders());
//       return response.data;
//     },
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["cart"] }); // Refresh data
//     },
//   });

//   // --- HANDLERS ---
//   const handleQuantityChange = (itemId: number, currentQty: number, change: number) => {
//     const newQty = currentQty + change;

//     if (newQty <= 0) {
//       // Jika 0, hapus item
//       if (confirm("Remove this item from cart?")) {
//         deleteMutation.mutate(itemId);
//       }
//     } else {
//       // Jika > 0, update qty
//       updateMutation.mutate({ id: itemId, quantity: newQty });
//     }
//   };

//   const handleCheckout = (restaurantId: number) => {
//     // Navigasi ke halaman checkout (Logic dummy sementara)
//     alert(`Proceeding to checkout for Restaurant ID: ${restaurantId}`);
//     // navigate('/checkout', { state: { restaurantId } });
//   };

//   const cartGroups = cartData?.data?.cart || [];

//   return (
//     <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
//       <Header />

//       {/* --- MAIN CONTAINER --- */}
//       {/* width: 800; top: 128px (mt-32); gap: 32px; */}
//       <main className="w-full max-w-[800px] mx-auto mt-32 mb-20 px-4 md:px-0 flex flex-col gap-8">
        
//         {/* 1. TITLE */}
//         <h1 className="text-4xl font-extrabold text-[#0A0D12]">
//           My Cart
//         </h1>

//         {/* LOADING STATE */}
//         {isLoading && (
//           <div className="flex justify-center py-20">
//             <Loader2 className="w-10 h-10 animate-spin text-primary-100" />
//           </div>
//         )}

//         {/* ERROR / EMPTY STATE */}
//         {!isLoading && (!token || cartGroups.length === 0) && (
//           <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
//             <p className="text-lg text-gray-500 font-medium mb-4">Your cart is empty.</p>
//             <button 
//               onClick={() => navigate('/')}
//               className="text-primary-100 font-bold hover:underline"
//             >
//               Browse Restaurants
//             </button>
//           </div>
//         )}

//         {/* 2. CART CARD PER RESTAURANT */}
//         {!isLoading && cartGroups.map((group) => (
//           <div 
//             key={group.restaurant.id}
//             className="w-full bg-white rounded-2xl p-5 shadow-[0px_0px_20px_0px_#CBCACA40] flex flex-col gap-5"
//           >
            
//             {/* a. Restaurant Header */}
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-3">
//                 <img 
//                   src={group.restaurant.logo} 
//                   alt={group.restaurant.name} 
//                   className="w-8 h-8 object-contain rounded-full bg-gray-50"
//                 />
//                 <span className="font-bold text-lg text-[#0A0D12]">
//                   {group.restaurant.name}
//                 </span>
//               </div>
//               <ChevronRight className="text-gray-400 w-5 h-5" />
//             </div>

//             {/* List Items */}
//             <div className="flex flex-col gap-4">
//               {group.items.map((item) => (
//                 <div key={item.id} className="flex items-center justify-between">
                  
//                   {/* Left Column: Image + Text */}
//                   <div className="flex items-center gap-4">
//                     {/* b. Menu Image (80x80, radius 12px) */}
//                     <img 
//                       src={item.menu.image} 
//                       alt={item.menu.foodName} 
//                       className="w-20 h-20 rounded-xl object-cover bg-gray-100"
//                     />
                    
//                     <div className="flex flex-col gap-1">
//                       {/* c. Food Name */}
//                       <span className="text-base font-medium text-[#0A0D12]">
//                         {item.menu.foodName}
//                       </span>
//                       {/* d. Price */}
//                       <span className="text-lg font-extrabold text-[#0A0D12]">
//                         {formatRupiah(item.menu.price)}
//                       </span>
//                     </div>
//                   </div>

//                   {/* e. Right Column: Quantity Buttons */}
//                   <div className="flex items-center gap-3">
//                     <button 
//                       onClick={() => handleQuantityChange(item.id, item.quantity, -1)}
//                       disabled={updateMutation.isPending || deleteMutation.isPending}
//                       className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 active:scale-95 transition disabled:opacity-50"
//                     >
//                       {item.quantity === 1 ? <Trash2 size={16} className="text-red-500" /> : <Minus size={16} className="text-[#0A0D12]" />}
//                     </button>
                    
//                     <span className="w-4 text-center font-bold text-[#0A0D12]">
//                       {item.quantity}
//                     </span>

//                     <button 
//                       onClick={() => handleQuantityChange(item.id, item.quantity, 1)}
//                       disabled={updateMutation.isPending || deleteMutation.isPending}
//                       className="w-8 h-8 rounded-full bg-[#0A0D12] text-white flex items-center justify-center hover:bg-gray-800 active:scale-95 transition disabled:opacity-50"
//                     >
//                       <Plus size={16} />
//                     </button>
//                   </div>

//                 </div>
//               ))}
//             </div>

//             {/* f. Garis Putus-putus */}
//             {/* width: 760 (full width minus padding), dashed */}
//             <div className="w-full h-px border-t border-dashed border-[#D5D7DA] my-1" />

//             {/* Footer: Total & Checkout */}
//             <div className="flex items-center justify-between">
              
//               {/* g. Total Text */}
//               <div className="flex items-center gap-2">
//                  <span className="text-xl font-extrabold text-[#0A0D12]">
//                    Total
//                  </span>
//                  <span className="text-xl font-extrabold text-[#C12116]">
//                    {formatRupiah(group.subtotal)}
//                  </span>
//               </div>

//               {/* h. Checkout Button */}
//               {/* width: 240; height: 48; radius: 100px; bg-primary-100 */}
//               <button 
//                 onClick={() => handleCheckout(group.restaurant.id)}
//                 className="w-[240px] h-12 rounded-full bg-[#C12116] text-[#FDFDFD] font-bold text-base hover:bg-red-700 transition shadow-lg hover:shadow-xl active:scale-95"
//               >
//                 Checkout
//               </button>

//             </div>

//           </div>
//         ))}

//       </main>

//       <Footer />
//     </div>
//   );
// }

// // Helper Format Rupiah
// function formatRupiah(amount: number) {
//   return new Intl.NumberFormat("id-ID", {
//     style: "currency",
//     currency: "IDR",
//     maximumFractionDigits: 0,
//   }).format(amount);
// }


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { ChevronRight, Minus, Plus, Loader2, Trash2 } from "lucide-react";
import { clsx } from "clsx";

import { RootState } from "@/redux/store";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// --- TYPES ---
interface CartItem {
  id: number;
  menu: {
    id: number;
    foodName: string;
    price: number;
    type: string;
    image: string;
  };
  quantity: number;
  itemTotal: number;
}

interface CartGroup {
  restaurant: {
    id: number;
    name: string;
    logo: string;
  };
  items: CartItem[];
  subtotal: number;
}

interface CartResponse {
  success: boolean;
  message: string;
  data: {
    cart: CartGroup[];
    summary: {
      totalItems: number;
      totalPrice: number;
      restaurantCount: number;
    };
  };
}

// --- API CONFIG ---
const API_BASE_URL = "https://restaurant-be-400174736012.asia-southeast2.run.app/api";

export default function MyCart() {
  const { token } = useSelector((state: RootState) => state.auth);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // Helper Headers
  const getHeaders = () => ({
    headers: { Authorization: `Bearer ${token}` },
  });

  // --- 1. FETCH CART ---
  const { data: cartData, isLoading, isError } = useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      if (!token) return null;
      const response = await axios.get<CartResponse>(`${API_BASE_URL}/cart`, getHeaders());
      return response.data;
    },
    enabled: !!token,
  });

  // --- 2. UPDATE QUANTITY MUTATION ---
  const updateMutation = useMutation({
    mutationFn: async ({ id, quantity }: { id: number; quantity: number }) => {
      const response = await axios.put(
        `${API_BASE_URL}/cart/${id}`,
        { quantity },
        getHeaders()
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  // --- 3. DELETE ITEM MUTATION ---
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await axios.delete(`${API_BASE_URL}/cart/${id}`, getHeaders());
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  // --- HANDLERS ---
  const handleQuantityChange = (itemId: number, currentQty: number, change: number) => {
    const newQty = currentQty + change;

    if (newQty <= 0) {
      if (confirm("Remove this item from cart?")) {
        deleteMutation.mutate(itemId);
      }
    } else {
      updateMutation.mutate({ id: itemId, quantity: newQty });
    }
  };

  // --- REVISI DI SINI ---
  const handleCheckout = (restaurantId: number) => {
    // Arahkan ke halaman Checkout dengan membawa ID restoran via state
    navigate('/checkout', { state: { restaurantId } });
  };

  const cartGroups = cartData?.data?.cart || [];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
      <Header />

      {/* --- MAIN CONTAINER --- */}
      <main className="w-full max-w-[800px] mx-auto mt-32 mb-20 px-4 md:px-0 flex flex-col gap-8">
        
        {/* 1. TITLE */}
        <h1 className="text-4xl font-extrabold text-[#0A0D12]">
          My Cart
        </h1>

        {/* LOADING STATE */}
        {isLoading && (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary-100" />
          </div>
        )}

        {/* ERROR / EMPTY STATE */}
        {!isLoading && (!token || cartGroups.length === 0) && (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
            <p className="text-lg text-gray-500 font-medium mb-4">Your cart is empty.</p>
            <button 
              onClick={() => navigate('/')}
              className="text-primary-100 font-bold hover:underline"
            >
              Browse Restaurants
            </button>
          </div>
        )}

        {/* 2. CART CARD PER RESTAURANT */}
        {!isLoading && cartGroups.map((group) => (
          <div 
            key={group.restaurant.id}
            className="w-full bg-white rounded-2xl p-5 shadow-[0px_0px_20px_0px_#CBCACA40] flex flex-col gap-5"
          >
            
            {/* a. Restaurant Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img 
                  src={group.restaurant.logo} 
                  alt={group.restaurant.name} 
                  className="w-8 h-8 object-contain rounded-full bg-gray-50"
                />
                <span className="font-bold text-lg text-[#0A0D12]">
                  {group.restaurant.name}
                </span>
              </div>
              <ChevronRight className="text-gray-400 w-5 h-5" />
            </div>

            {/* List Items */}
            <div className="flex flex-col gap-4">
              {group.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between">
                  
                  {/* Left Column: Image + Text */}
                  <div className="flex items-center gap-4">
                    <img 
                      src={item.menu.image} 
                      alt={item.menu.foodName} 
                      className="w-20 h-20 rounded-xl object-cover bg-gray-100"
                    />
                    
                    <div className="flex flex-col gap-1">
                      <span className="text-base font-medium text-[#0A0D12]">
                        {item.menu.foodName}
                      </span>
                      <span className="text-lg font-extrabold text-[#0A0D12]">
                        {formatRupiah(item.menu.price)}
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Quantity Buttons */}
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => handleQuantityChange(item.id, item.quantity, -1)}
                      disabled={updateMutation.isPending || deleteMutation.isPending}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 active:scale-95 transition disabled:opacity-50"
                    >
                      {item.quantity === 1 ? <Trash2 size={16} className="text-red-500" /> : <Minus size={16} className="text-[#0A0D12]" />}
                    </button>
                    
                    <span className="w-4 text-center font-bold text-[#0A0D12]">
                      {item.quantity}
                    </span>

                    <button 
                      onClick={() => handleQuantityChange(item.id, item.quantity, 1)}
                      disabled={updateMutation.isPending || deleteMutation.isPending}
                      className="w-8 h-8 rounded-full bg-[#0A0D12] text-white flex items-center justify-center hover:bg-gray-800 active:scale-95 transition disabled:opacity-50"
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                </div>
              ))}
            </div>

            {/* Separator */}
            <div className="w-full h-px border-t border-dashed border-[#D5D7DA] my-1" />

            {/* Footer: Total & Checkout */}
            <div className="flex items-center justify-between">
              
              <div className="flex items-center gap-2">
                 <span className="text-xl font-extrabold text-[#0A0D12]">
                   Total
                 </span>
                 <span className="text-xl font-extrabold text-[#C12116]">
                   {formatRupiah(group.subtotal)}
                 </span>
              </div>

              <button 
                onClick={() => handleCheckout(group.restaurant.id)}
                className="w-[240px] h-12 rounded-full bg-[#C12116] text-[#FDFDFD] font-bold text-base hover:bg-red-700 transition shadow-lg hover:shadow-xl active:scale-95"
              >
                Checkout
              </button>

            </div>

          </div>
        ))}

      </main>

      <Footer />
    </div>
  );
}

function formatRupiah(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}