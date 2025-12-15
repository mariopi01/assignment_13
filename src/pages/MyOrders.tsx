// // // import { useState } from "react";
// // // import { useNavigate } from "react-router-dom";
// // // import { useSelector, useDispatch } from "react-redux";
// // // import { useQuery } from "@tanstack/react-query";
// // // import axios from "axios";
// // // import { Search, Loader2 } from "lucide-react";
// // // import { clsx } from "clsx";

// // // import { RootState } from "@/redux/store";
// // // import { logout } from "@/redux/slices/authSlice";
// // // import Header from "@/components/Header";
// // // import Footer from "@/components/Footer";

// // // // --- TYPES ---
// // // interface OrderItem {
// // //   menuId: number;
// // //   menuName: string;
// // //   price: number;
// // //   image: string;
// // //   quantity: number;
// // //   itemTotal: number;
// // // }

// // // interface OrderRestaurant {
// // //   restaurant: {
// // //     id: number;
// // //     name: string;
// // //     logo: string;
// // //   };
// // //   items: OrderItem[];
// // //   subtotal: number;
// // // }

// // // interface Order {
// // //   id: number;
// // //   transactionId: string;
// // //   status: string;
// // //   paymentMethod: string;
// // //   deliveryAddress: string;
// // //   phone: string;
// // //   pricing: {
// // //     subtotal: number;
// // //     serviceFee: number;
// // //     deliveryFee: number;
// // //     totalPrice: number;
// // //   };
// // //   restaurants: OrderRestaurant[];
// // //   createdAt: string;
// // //   updatedAt: string;
// // // }

// // // interface OrdersResponse {
// // //   success: boolean;
// // //   message: string;
// // //   data: {
// // //     orders: Order[];
// // //     pagination: {
// // //       page: number;
// // //       limit: number;
// // //       total: number;
// // //       totalPages: number;
// // //     };
// // //   };
// // // }

// // // // --- CONSTANTS ---
// // // const ORDER_STATUSES = [
// // //   { label: "Status", value: "" }, // Default / All (jika API support)
// // //   { label: "Preparing", value: "preparing" },
// // //   { label: "On the Way", value: "on_the_way" },
// // //   { label: "Delivered", value: "delivered" },
// // //   { label: "Done", value: "done" },
// // //   { label: "Canceled", value: "canceled" },
// // // ];

// // // const API_BASE_URL = "https://restaurant-be-400174736012.asia-southeast2.run.app/api";

// // // // --- UTILS ---
// // // const formatRupiah = (num: number) => {
// // //   return new Intl.NumberFormat("id-ID", {
// // //     style: "currency",
// // //     currency: "IDR",
// // //     maximumFractionDigits: 0,
// // //   }).format(num);
// // // };

// // // export default function MyOrders() {
// // //   const navigate = useNavigate();
// // //   const dispatch = useDispatch();
// // //   const { user, token } = useSelector((state: RootState) => state.auth);

// // //   // States
// // //   const [activeStatus, setActiveStatus] = useState("done"); // Default status filter
// // //   const [searchQuery, setSearchQuery] = useState("");

// // //   // --- 1. FETCH ORDERS ---
// // //   const { data: orderData, isLoading } = useQuery({
// // //     queryKey: ["myOrders", activeStatus],
// // //     queryFn: async () => {
// // //       if (!token) return null;
// // //       const response = await axios.get<OrdersResponse>(
// // //         `${API_BASE_URL}/order/my-order`,
// // //         {
// // //           params: {
// // //             status: activeStatus,
// // //             page: 1,
// // //             limit: 10,
// // //           },
// // //           headers: { Authorization: `Bearer ${token}` },
// // //         }
// // //       );
// // //       return response.data;
// // //     },
// // //     enabled: !!token,
// // //   });

// // //   const orders = orderData?.data?.orders || [];

// // //   // Client-side Search Filter (karena API search order mungkin belum ada, filter manual)
// // //   const filteredOrders = orders.filter((order) => {
// // //     if (!searchQuery) return true;
// // //     // Cari berdasarkan nama restoran atau nama menu
// // //     return order.restaurants.some((r) => 
// // //       r.restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
// // //       r.items.some(item => item.menuName.toLowerCase().includes(searchQuery.toLowerCase()))
// // //     );
// // //   });

// // //   // --- HANDLERS ---
// // //   const handleLogout = () => {
// // //     dispatch(logout());
// // //     navigate("/auth");
// // //   };

// // //   const handleGiveReview = (orderId: number) => {
// // //     navigate(`/review/${orderId}`);
// // //   };

// // //   return (
// // //     <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
// // //       <Header />

// // //       {/* --- MAIN CONTAINER --- */}
// // //       {/* Width 1200px, Centered, Top 128px */}
// // //       <main className="w-full max-w-[1200px] mx-auto mt-32 mb-20 px-4 xl:px-0 flex flex-col lg:flex-row gap-8">
        
// // //         {/* === COLUMN KIRI: SIDEBAR === */}
// // //         {/* Width 240px */}
// // //         <aside className="w-full lg:w-[240px] h-fit bg-white rounded-2xl p-5 flex flex-col gap-6 shadow-sm border border-gray-100">
           
// // //            {/* a. Avatar + Name */}
// // //            <div className="flex items-center gap-3">
// // //               <img 
// // //                 src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || "User"}`} 
// // //                 alt="Avatar" 
// // //                 className="w-12 h-12 rounded-full object-cover bg-gray-100"
// // //               />
// // //               <span className="text-lg font-bold text-[#0A0D12]">
// // //                 {user?.name || "Guest"}
// // //               </span>
// // //            </div>

// // //            {/* Divider */}
// // //            <div className="w-full h-px bg-gray-200" />

// // //            {/* Menu Buttons */}
// // //            <div className="flex flex-col gap-4">
// // //               {/* b. Delivery Address */}
// // //               <button className="flex items-center gap-3 text-md font-medium text-[#0A0D12] hover:text-primary-100 transition">
// // //                  <img src="/marker-pin.png" alt="Address" className="w-6 h-6 object-contain" />
// // //                  <span>Delivery Address</span>
// // //               </button>

// // //               {/* c. My Orders (Active) */}
// // //               <button className="flex items-center gap-3 text-md font-bold text-primary-100 transition">
// // //                  <img src="/myorder_icon.png" alt="Orders" className="w-6 h-6 object-contain" />
// // //                  <span>My Orders</span>
// // //               </button>

// // //               {/* d. Logout */}
// // //               <button 
// // //                 onClick={handleLogout}
// // //                 className="flex items-center gap-3 text-md font-medium text-[#0A0D12] hover:text-red-600 transition"
// // //               >
// // //                  <img src="/logout.png" alt="Logout" className="w-6 h-6 object-contain" />
// // //                  <span>Logout</span>
// // //               </button>
// // //            </div>

// // //         </aside>

// // //         {/* === COLUMN KANAN: CONTENT === */}
// // //         {/* Width 928px */}
// // //         <div className="flex-1 flex flex-col gap-6">
           
// // //            {/* a. Title */}
// // //            <h1 className="text-4xl font-extrabold text-[#0A0D12]">
// // //              My Orders
// // //            </h1>

// // //            {/* b. Content Container */}
// // //            <div className="w-full bg-white rounded-2xl p-6 flex flex-col gap-5 shadow-sm border border-gray-100">
              
// // //               {/* b.1 & b.2 Search & Filters */}
// // //               <div className="flex flex-col md:flex-row items-center gap-4">
                 
// // //                  {/* Search Box */}
// // //                  <div className="w-full md:w-[598px] h-11 rounded-full border border-neutral-300 flex items-center px-4 gap-2">
// // //                     <Search className="text-gray-400 w-5 h-5" />
// // //                     <input 
// // //                       type="text" 
// // //                       placeholder="Search my order..." 
// // //                       value={searchQuery}
// // //                       onChange={(e) => setSearchQuery(e.target.value)}
// // //                       className="flex-1 bg-transparent outline-none text-sm font-medium text-[#0A0D12] placeholder-gray-400"
// // //                     />
// // //                  </div>

// // //                  {/* Status Filters */}
// // //                  <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
// // //                     {ORDER_STATUSES.slice(1).map((status) => ( // Skip "Status" label for visual cleanliness
// // //                       <button
// // //                         key={status.value}
// // //                         onClick={() => setActiveStatus(status.value)}
// // //                         className={clsx(
// // //                           "min-w-[101px] h-[46px] rounded-full px-4 border text-sm font-semibold whitespace-nowrap transition",
// // //                           activeStatus === status.value 
// // //                             ? "bg-[#0A0D12] text-white border-[#0A0D12]" 
// // //                             : "bg-white text-[#0A0D12] border-neutral-300 hover:bg-gray-50"
// // //                         )}
// // //                       >
// // //                         {status.label}
// // //                       </button>
// // //                     ))}
// // //                  </div>

// // //               </div>

// // //               {/* c. Order List */}
// // //               <div className="flex flex-col gap-4 mt-2">
                 
// // //                  {isLoading && (
// // //                    <div className="flex justify-center py-10">
// // //                      <Loader2 className="animate-spin text-primary-100 w-8 h-8" />
// // //                    </div>
// // //                  )}

// // //                  {!isLoading && filteredOrders.length === 0 && (
// // //                    <div className="text-center py-10 text-gray-500 font-medium">
// // //                      No orders found in "{activeStatus}" status.
// // //                    </div>
// // //                  )}

// // //                  {!isLoading && filteredOrders.map((order) => (
// // //                     // Karena order bisa multi-resto tapi UI request per resto (kartu terpisah), kita map restaurants
// // //                     // Note: API response "restaurants" is array. Jika 1 order = 1 transaksi, kita tampilkan per item resto
// // //                     order.restaurants.map((restoGroup, idx) => (
// // //                       <div 
// // //                         key={`${order.id}-${idx}`}
// // //                         className="w-full bg-white rounded-2xl p-5 shadow-[0px_0px_20px_0px_#CBCACA40] flex flex-col gap-4 border border-gray-100"
// // //                       >
                         
// // //                          {/* c.0 Restaurant Header */}
// // //                          <div className="flex items-center gap-3">
// // //                             <img 
// // //                               src={restoGroup.restaurant.logo} 
// // //                               alt="Logo" 
// // //                               className="w-8 h-8 rounded-full object-cover bg-gray-50"
// // //                             />
// // //                             <span className="text-lg font-bold text-[#0A0D12]">
// // //                               {restoGroup.restaurant.name}
// // //                             </span>
// // //                          </div>

// // //                          {/* c.1 Menu Items */}
// // //                          {restoGroup.items.map((item, itemIdx) => (
// // //                            <div key={itemIdx} className="flex items-center gap-4">
// // //                               <img 
// // //                                 src={item.image} 
// // //                                 alt={item.menuName} 
// // //                                 className="w-20 h-20 rounded-xl object-cover bg-gray-100"
// // //                               />
// // //                               <div className="flex flex-col gap-1">
// // //                                  <span className="text-md font-bold text-[#0A0D12]">
// // //                                    {item.menuName}
// // //                                  </span>
// // //                                  <span className="text-md font-medium text-gray-500">
// // //                                    {item.quantity} x {formatRupiah(item.price)}
// // //                                  </span>
// // //                               </div>
// // //                            </div>
// // //                          ))}

// // //                          {/* c.2 Horizontal Line */}
// // //                          <div className="w-full h-px bg-neutral-300" />

// // //                          {/* Bottom Section */}
// // //                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            
// // //                             {/* c.3 & c.4 Total */}
// // //                             <div className="flex flex-col">
// // //                                <span className="text-md font-medium text-[#0A0D12]">Total</span>
// // //                                <span className="text-xl font-extrabold text-[#0A0D12]">
// // //                                  {formatRupiah(restoGroup.subtotal)}
// // //                                </span>
// // //                             </div>

// // //                             {/* c.5 Give Review Button */}
// // //                             {/* Mobile: Pindah ke bawah (Default Flex Col) */}
// // //                             {/* Only show if status is done/delivered */}
// // //                             {["done", "delivered"].includes(order.status) && (
// // //                               <button 
// // //                                 onClick={() => handleGiveReview(order.id)}
// // //                                 className="w-full md:w-[240px] h-12 bg-primary-100 rounded-full text-white font-bold text-md hover:bg-red-700 transition shadow-md active:scale-95"
// // //                               >
// // //                                 Give Review
// // //                               </button>
// // //                             )}

// // //                          </div>

// // //                       </div>
// // //                     ))
// // //                  ))}

// // //               </div>

// // //            </div>

// // //         </div>

// // //       </main>

// // //       <Footer />
// // //     </div>
// // //   );
// // // }


// // import { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { useSelector, useDispatch } from "react-redux";
// // import { useQuery } from "@tanstack/react-query";
// // import axios from "axios";
// // import { Search, Loader2 } from "lucide-react";
// // import { clsx } from "clsx";

// // import { RootState } from "@/redux/store";
// // import { logout } from "@/redux/slices/authSlice";
// // import Header from "@/components/Header";
// // import Footer from "@/components/Footer";

// // // --- TYPES ---
// // interface OrderItem {
// //   menuId: number;
// //   menuName: string;
// //   price: number;
// //   image: string;
// //   quantity: number;
// //   itemTotal: number;
// // }

// // interface OrderRestaurant {
// //   restaurant: {
// //     id: number;
// //     name: string;
// //     logo: string;
// //   };
// //   items: OrderItem[];
// //   subtotal: number;
// // }

// // interface Order {
// //   id: number;
// //   transactionId: string;
// //   status: string;
// //   paymentMethod: string;
// //   deliveryAddress: string;
// //   phone: string;
// //   pricing: {
// //     subtotal: number;
// //     serviceFee: number;
// //     deliveryFee: number;
// //     totalPrice: number;
// //   };
// //   restaurants: OrderRestaurant[];
// //   createdAt: string;
// //   updatedAt: string;
// // }

// // interface OrdersResponse {
// //   success: boolean;
// //   message: string;
// //   data: {
// //     orders: Order[];
// //     pagination: {
// //       page: number;
// //       limit: number;
// //       total: number;
// //       totalPages: number;
// //     };
// //   };
// // }

// // // --- CONSTANTS ---
// // const ORDER_STATUSES = [
// //   { label: "Status", value: "" }, 
// //   { label: "Preparing", value: "preparing" },
// //   { label: "On the Way", value: "on_the_way" },
// //   { label: "Delivered", value: "delivered" },
// //   { label: "Done", value: "done" },
// //   { label: "Canceled", value: "canceled" },
// // ];

// // const API_BASE_URL = "https://restaurant-be-400174736012.asia-southeast2.run.app/api";

// // // --- UTILS ---
// // const formatRupiah = (num: number) => {
// //   return new Intl.NumberFormat("id-ID", {
// //     style: "currency",
// //     currency: "IDR",
// //     maximumFractionDigits: 0,
// //   }).format(num);
// // };

// // export default function MyOrders() {
// //   const navigate = useNavigate();
// //   const dispatch = useDispatch();
// //   const { user, token } = useSelector((state: RootState) => state.auth);

// //   // States
// //   const [activeStatus, setActiveStatus] = useState("done"); 
// //   const [searchQuery, setSearchQuery] = useState("");

// //   // --- FETCH ORDERS ---
// //   const { data: orderData, isLoading } = useQuery({
// //     queryKey: ["myOrders", activeStatus],
// //     queryFn: async () => {
// //       if (!token) return null;
// //       const response = await axios.get<OrdersResponse>(
// //         `${API_BASE_URL}/order/my-order`,
// //         {
// //           params: {
// //             status: activeStatus,
// //             page: 1,
// //             limit: 10,
// //           },
// //           headers: { Authorization: `Bearer ${token}` },
// //         }
// //       );
// //       return response.data;
// //     },
// //     enabled: !!token,
// //   });

// //   const orders = orderData?.data?.orders || [];

// //   const filteredOrders = orders.filter((order) => {
// //     if (!searchQuery) return true;
// //     return order.restaurants.some((r) => 
// //       r.restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
// //       r.items.some(item => item.menuName.toLowerCase().includes(searchQuery.toLowerCase()))
// //     );
// //   });

// //   // --- HANDLERS ---
// //   const handleLogout = () => {
// //     dispatch(logout());
// //     navigate("/auth");
// //   };

// //   const handleGiveReview = (orderId: number) => {
// //     navigate(`/review/${orderId}`);
// //   };

// //   return (
// //     <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
// //       <Header />

// //       {/* --- MAIN CONTAINER --- */}
// //       {/* Update: Padding 'px-4 md:px-8' agar tidak spill di mobile */}
// //       <main className="w-full max-w-[1200px] mx-auto mt-32 mb-20 px-4 md:px-8 flex flex-col lg:flex-row gap-8">
        
// //         {/* === COLUMN KIRI: SIDEBAR === */}
// //         {/* Shrink-0 agar sidebar tidak mengecil gepeng */}
// //         <aside className="w-full lg:w-[240px] shrink-0 h-fit bg-white rounded-2xl p-5 flex flex-col gap-6 shadow-sm border border-gray-100">
           
// //            {/* Avatar + Name */}
// //            <div className="flex items-center gap-3 overflow-hidden">
// //               <img 
// //                 src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || "User"}`} 
// //                 alt="Avatar" 
// //                 className="w-12 h-12 rounded-full object-cover bg-gray-100 shrink-0"
// //               />
// //               <span className="text-lg font-bold text-[#0A0D12] truncate">
// //                 {user?.name || "Guest"}
// //               </span>
// //            </div>

// //            <div className="w-full h-px bg-gray-200" />

// //            {/* Menu Buttons */}
// //            <div className="flex flex-col gap-4">
// //               <button className="flex items-center gap-3 text-md font-medium text-[#0A0D12] hover:text-primary-100 transition">
// //                  <img src="/marker-pin.png" alt="Address" className="w-6 h-6 object-contain" />
// //                  <span>Delivery Address</span>
// //               </button>

// //               <button className="flex items-center gap-3 text-md font-bold text-primary-100 transition">
// //                  <img src="/myorder_icon.png" alt="Orders" className="w-6 h-6 object-contain" />
// //                  <span>My Orders</span>
// //               </button>

// //               <button 
// //                 onClick={handleLogout}
// //                 className="flex items-center gap-3 text-md font-medium text-[#0A0D12] hover:text-red-600 transition"
// //               >
// //                  <img src="/logout.png" alt="Logout" className="w-6 h-6 object-contain" />
// //                  <span>Logout</span>
// //               </button>
// //            </div>

// //         </aside>

// //         {/* === COLUMN KANAN: CONTENT === */}
// //         {/* min-w-0 untuk mencegah flex child overflow */}
// //         <div className="flex-1 flex flex-col gap-6 min-w-0">
           
// //            <h1 className="text-4xl font-extrabold text-[#0A0D12]">
// //              My Orders
// //            </h1>

// //            <div className="w-full bg-white rounded-2xl p-6 flex flex-col gap-5 shadow-sm border border-gray-100">
              
// //               {/* Search & Filters */}
// //               <div className="flex flex-col md:flex-row items-center gap-4">
                 
// //                  <div className="w-full md:flex-1 h-11 rounded-full border border-neutral-300 flex items-center px-4 gap-2">
// //                     <Search className="text-gray-400 w-5 h-5 shrink-0" />
// //                     <input 
// //                       type="text" 
// //                       placeholder="Search my order..." 
// //                       value={searchQuery}
// //                       onChange={(e) => setSearchQuery(e.target.value)}
// //                       className="flex-1 bg-transparent outline-none text-sm font-medium text-[#0A0D12] placeholder-gray-400 min-w-0"
// //                     />
// //                  </div>

// //                  <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide shrink-0">
// //                     {ORDER_STATUSES.slice(1).map((status) => (
// //                       <button
// //                         key={status.value}
// //                         onClick={() => setActiveStatus(status.value)}
// //                         className={clsx(
// //                           "min-w-[101px] h-[46px] rounded-full px-4 border text-sm font-semibold whitespace-nowrap transition",
// //                           activeStatus === status.value 
// //                             ? "bg-[#0A0D12] text-white border-[#0A0D12]" 
// //                             : "bg-white text-[#0A0D12] border-neutral-300 hover:bg-gray-50"
// //                         )}
// //                       >
// //                         {status.label}
// //                       </button>
// //                     ))}
// //                  </div>

// //               </div>

// //               {/* Order List */}
// //               <div className="flex flex-col gap-4 mt-2">
                 
// //                  {isLoading && (
// //                    <div className="flex justify-center py-10">
// //                      <Loader2 className="animate-spin text-primary-100 w-8 h-8" />
// //                    </div>
// //                  )}

// //                  {!isLoading && filteredOrders.length === 0 && (
// //                    <div className="text-center py-10 text-gray-500 font-medium">
// //                      No orders found in "{activeStatus}" status.
// //                    </div>
// //                  )}

// //                  {!isLoading && filteredOrders.map((order) => (
// //                     order.restaurants.map((restoGroup, idx) => (
// //                       <div 
// //                         key={`${order.id}-${idx}`}
// //                         className="w-full bg-white rounded-2xl p-5 shadow-[0px_0px_20px_0px_#CBCACA40] flex flex-col gap-4 border border-gray-100"
// //                       >
                         
// //                          {/* Restaurant Header */}
// //                          <div className="flex items-center gap-3">
// //                             <img 
// //                               src={restoGroup.restaurant.logo} 
// //                               alt="Logo" 
// //                               className="w-8 h-8 rounded-full object-cover bg-gray-50 shrink-0"
// //                             />
// //                             <span className="text-lg font-bold text-[#0A0D12] truncate">
// //                               {restoGroup.restaurant.name}
// //                             </span>
// //                          </div>

// //                          {/* Menu Items */}
// //                          {restoGroup.items.map((item, itemIdx) => (
// //                            <div key={itemIdx} className="flex items-center gap-4">
// //                               <img 
// //                                 src={item.image} 
// //                                 alt={item.menuName} 
// //                                 className="w-20 h-20 rounded-xl object-cover bg-gray-100 shrink-0"
// //                               />
// //                               {/* Tambahkan min-w-0 agar text truncate bekerja */}
// //                               <div className="flex flex-col gap-1 flex-1 min-w-0">
// //                                  <span className="text-md font-bold text-[#0A0D12] truncate">
// //                                    {item.menuName}
// //                                  </span>
// //                                  <span className="text-md font-medium text-gray-500 truncate">
// //                                    {item.quantity} x {formatRupiah(item.price)}
// //                                  </span>
// //                               </div>
// //                            </div>
// //                          ))}

// //                          <div className="w-full h-px bg-neutral-300" />

// //                          {/* Bottom Section */}
// //                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            
// //                             <div className="flex flex-col">
// //                                <span className="text-md font-medium text-[#0A0D12]">Total</span>
// //                                <span className="text-xl font-extrabold text-[#0A0D12]">
// //                                  {formatRupiah(restoGroup.subtotal)}
// //                                </span>
// //                             </div>

// //                             {/* Give Review Button */}
// //                             {["done", "delivered"].includes(order.status) && (
// //                               <button 
// //                                 onClick={() => handleGiveReview(order.id)}
// //                                 className="w-full md:w-[240px] h-12 bg-primary-100 rounded-full text-white font-bold text-md hover:bg-red-700 transition shadow-md active:scale-95 shrink-0"
// //                               >
// //                                 Give Review
// //                               </button>
// //                             )}

// //                          </div>

// //                       </div>
// //                     ))
// //                  ))}

// //               </div>

// //            </div>

// //         </div>

// //       </main>

// //       <Footer />
// //     </div>
// //   );
// // }


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
// import { useQuery } from "@tanstack/react-query";
// import axios from "axios";
// import { Search, Loader2 } from "lucide-react";
// import { clsx } from "clsx";

// import { RootState } from "@/redux/store";
// import { logout } from "@/redux/slices/authSlice";
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";

// // --- TYPES ---
// interface OrderItem {
//   menuId: number;
//   menuName: string;
//   price: number;
//   image: string;
//   quantity: number;
//   itemTotal: number;
// }

// interface OrderRestaurant {
//   restaurant: {
//     id: number;
//     name: string;
//     logo: string;
//   };
//   items: OrderItem[];
//   subtotal: number;
// }

// interface Order {
//   id: number;
//   transactionId: string;
//   status: string;
//   paymentMethod: string;
//   deliveryAddress: string;
//   phone: string;
//   pricing: {
//     subtotal: number;
//     serviceFee: number;
//     deliveryFee: number;
//     totalPrice: number; // Ini yang akan digunakan
//   };
//   restaurants: OrderRestaurant[];
//   createdAt: string;
//   updatedAt: string;
// }

// interface OrdersResponse {
//   success: boolean;
//   message: string;
//   data: {
//     orders: Order[];
//     pagination: {
//       page: number;
//       limit: number;
//       total: number;
//       totalPages: number;
//     };
//   };
// }

// // --- CONSTANTS ---
// const ORDER_STATUSES = [
//   { label: "Status", value: "" }, 
//   { label: "Preparing", value: "preparing" },
//   { label: "On the Way", value: "on_the_way" },
//   { label: "Delivered", value: "delivered" },
//   { label: "Done", value: "done" },
//   { label: "Canceled", value: "canceled" },
// ];

// const API_BASE_URL = "https://restaurant-be-400174736012.asia-southeast2.run.app/api";

// // --- UTILS ---
// const formatRupiah = (num: number) => {
//   return new Intl.NumberFormat("id-ID", {
//     style: "currency",
//     currency: "IDR",
//     maximumFractionDigits: 0,
//   }).format(num);
// };

// export default function MyOrders() {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { user, token } = useSelector((state: RootState) => state.auth);

//   // States
//   const [activeStatus, setActiveStatus] = useState("done"); 
//   const [searchQuery, setSearchQuery] = useState("");

//   // --- FETCH ORDERS ---
//   const { data: orderData, isLoading } = useQuery({
//     queryKey: ["myOrders", activeStatus],
//     queryFn: async () => {
//       if (!token) return null;
//       const response = await axios.get<OrdersResponse>(
//         `${API_BASE_URL}/order/my-order`,
//         {
//           params: {
//             status: activeStatus,
//             page: 1,
//             limit: 10,
//           },
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );
//       return response.data;
//     },
//     enabled: !!token,
//   });

//   const orders = orderData?.data?.orders || [];

//   const filteredOrders = orders.filter((order) => {
//     if (!searchQuery) return true;
//     return order.restaurants.some((r) => 
//       r.restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
//       r.items.some(item => item.menuName.toLowerCase().includes(searchQuery.toLowerCase()))
//     );
//   });

//   // --- HANDLERS ---
//   const handleLogout = () => {
//     dispatch(logout());
//     navigate("/auth");
//   };

//   const handleGiveReview = (orderId: number) => {
//     navigate(`/review/${orderId}`);
//   };

//   return (
//     <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
//       <Header />

//       {/* --- MAIN CONTAINER --- */}
//       <main className="w-full max-w-[1200px] mx-auto mt-32 mb-20 px-4 md:px-8 flex flex-col lg:flex-row gap-8">
        
//         {/* === COLUMN KIRI: SIDEBAR === */}
//         <aside className="w-full lg:w-[240px] shrink-0 h-fit bg-white rounded-2xl p-5 flex flex-col gap-6 shadow-sm border border-gray-100">
           
//            <div className="flex items-center gap-3 overflow-hidden">
//               <img 
//                 src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || "User"}`} 
//                 alt="Avatar" 
//                 className="w-12 h-12 rounded-full object-cover bg-gray-100 shrink-0"
//               />
//               <span className="text-lg font-bold text-[#0A0D12] truncate">
//                 {user?.name || "Guest"}
//               </span>
//            </div>

//            <div className="w-full h-px bg-gray-200" />

//            <div className="flex flex-col gap-4">
//               <button className="flex items-center gap-3 text-md font-medium text-[#0A0D12] hover:text-primary-100 transition">
//                  <img src="/marker-pin.png" alt="Address" className="w-6 h-6 object-contain" />
//                  <span>Delivery Address</span>
//               </button>

//               <button className="flex items-center gap-3 text-md font-bold text-primary-100 transition">
//                  <img src="/myorder_icon.png" alt="Orders" className="w-6 h-6 object-contain" />
//                  <span>My Orders</span>
//               </button>

//               <button 
//                 onClick={handleLogout}
//                 className="flex items-center gap-3 text-md font-medium text-[#0A0D12] hover:text-red-600 transition"
//               >
//                  <img src="/logout.png" alt="Logout" className="w-6 h-6 object-contain" />
//                  <span>Logout</span>
//               </button>
//            </div>

//         </aside>

//         {/* === COLUMN KANAN: CONTENT === */}
//         <div className="flex-1 flex flex-col gap-6 min-w-0">
           
//            <h1 className="text-4xl font-extrabold text-[#0A0D12]">
//              My Orders
//            </h1>

//            <div className="w-full bg-white rounded-2xl p-6 flex flex-col gap-5 shadow-sm border border-gray-100">
              
//               {/* Search & Filters */}
//               <div className="flex flex-col md:flex-row items-center gap-4">
                 
//                  <div className="w-full md:flex-1 h-11 rounded-full border border-neutral-300 flex items-center px-4 gap-2">
//                     <Search className="text-gray-400 w-5 h-5 shrink-0" />
//                     <input 
//                       type="text" 
//                       placeholder="Search my order..." 
//                       value={searchQuery}
//                       onChange={(e) => setSearchQuery(e.target.value)}
//                       className="flex-1 bg-transparent outline-none text-sm font-medium text-[#0A0D12] placeholder-gray-400 min-w-0"
//                     />
//                  </div>

//                  <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide shrink-0">
//                     {ORDER_STATUSES.slice(1).map((status) => (
//                       <button
//                         key={status.value}
//                         onClick={() => setActiveStatus(status.value)}
//                         className={clsx(
//                           "min-w-[101px] h-[46px] rounded-full px-4 border text-sm font-semibold whitespace-nowrap transition",
//                           activeStatus === status.value 
//                             ? "bg-[#0A0D12] text-white border-[#0A0D12]" 
//                             : "bg-white text-[#0A0D12] border-neutral-300 hover:bg-gray-50"
//                         )}
//                       >
//                         {status.label}
//                       </button>
//                     ))}
//                  </div>

//               </div>

//               {/* Order List */}
//               <div className="flex flex-col gap-4 mt-2">
                 
//                  {isLoading && (
//                    <div className="flex justify-center py-10">
//                      <Loader2 className="animate-spin text-primary-100 w-8 h-8" />
//                    </div>
//                  )}

//                  {!isLoading && filteredOrders.length === 0 && (
//                    <div className="text-center py-10 text-gray-500 font-medium">
//                      No orders found in "{activeStatus}" status.
//                    </div>
//                  )}

//                  {!isLoading && filteredOrders.map((order) => (
//                     order.restaurants.map((restoGroup, idx) => (
//                       <div 
//                         key={`${order.id}-${idx}`}
//                         className="w-full bg-white rounded-2xl p-5 shadow-[0px_0px_20px_0px_#CBCACA40] flex flex-col gap-4 border border-gray-100"
//                       >
                         
//                          {/* Restaurant Header */}
//                          <div className="flex items-center gap-3">
//                             <img 
//                               src={restoGroup.restaurant.logo} 
//                               alt="Logo" 
//                               className="w-8 h-8 rounded-full object-cover bg-gray-50 shrink-0"
//                             />
//                             <span className="text-lg font-bold text-[#0A0D12] truncate">
//                               {restoGroup.restaurant.name}
//                             </span>
//                          </div>

//                          {/* Menu Items */}
//                          {restoGroup.items.map((item, itemIdx) => (
//                            <div key={itemIdx} className="flex items-center gap-4">
//                               <img 
//                                 src={item.image} 
//                                 alt={item.menuName} 
//                                 className="w-20 h-20 rounded-xl object-cover bg-gray-100 shrink-0"
//                               />
//                               <div className="flex flex-col gap-1 flex-1 min-w-0">
//                                  <span className="text-md font-bold text-[#0A0D12] truncate">
//                                    {item.menuName}
//                                  </span>
//                                  <span className="text-md font-medium text-gray-500 truncate">
//                                    {item.quantity} x {formatRupiah(item.price)}
//                                  </span>
//                               </div>
//                            </div>
//                          ))}

//                          <div className="w-full h-px bg-neutral-300" />

//                          {/* Bottom Section */}
//                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            
//                             {/* REVISI: Menggunakan order.pricing.totalPrice */}
//                             <div className="flex flex-col">
//                                <span className="text-md font-medium text-[#0A0D12]">Total</span>
//                                <span className="text-xl font-extrabold text-[#0A0D12]">
//                                  {formatRupiah(order.pricing.totalPrice)}
//                                </span>
//                             </div>

//                             {/* Give Review Button */}
//                             {["done", "delivered"].includes(order.status) && (
//                               <button 
//                                 onClick={() => handleGiveReview(order.id)}
//                                 className="w-full md:w-[240px] h-12 bg-primary-100 rounded-full text-white font-bold text-md hover:bg-red-700 transition shadow-md active:scale-95 shrink-0"
//                               >
//                                 Give Review
//                               </button>
//                             )}

//                          </div>

//                       </div>
//                     ))
//                  ))}

//               </div>

//            </div>

//         </div>

//       </main>

//       <Footer />
//     </div>
//   );
// }


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Search, Loader2 } from "lucide-react";
import { clsx } from "clsx";

import { RootState } from "@/redux/store";
import { logout } from "@/redux/slices/authSlice";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// --- TYPES ---
interface OrderItem {
  menuId: number;
  menuName: string;
  price: number;
  image: string;
  quantity: number;
  itemTotal: number;
}

interface OrderRestaurant {
  restaurant: {
    id: number;
    name: string;
    logo: string;
  };
  items: OrderItem[];
  subtotal: number;
}

interface Order {
  id: number;
  transactionId: string;
  status: string;
  paymentMethod: string;
  deliveryAddress: string;
  phone: string;
  pricing: {
    subtotal: number;
    serviceFee: number;
    deliveryFee: number;
    totalPrice: number;
  };
  restaurants: OrderRestaurant[];
  createdAt: string;
  updatedAt: string;
}

interface OrdersResponse {
  success: boolean;
  message: string;
  data: {
    orders: Order[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

// --- CONSTANTS ---
const ORDER_STATUSES = [
  { label: "All Status", value: "" }, 
  { label: "Preparing", value: "preparing" },
  { label: "On the Way", value: "on_the_way" },
  { label: "Delivered", value: "delivered" },
  { label: "Done", value: "done" },
  { label: "Canceled", value: "canceled" },
];

const API_BASE_URL = "https://restaurant-be-400174736012.asia-southeast2.run.app/api";

// --- UTILS ---
const formatRupiah = (num: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(num);
};

export default function MyOrders() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, token } = useSelector((state: RootState) => state.auth);

  // States
  const [activeStatus, setActiveStatus] = useState("done"); 
  const [searchQuery, setSearchQuery] = useState("");

  // --- FETCH ORDERS ---
  const { data: orderData, isLoading } = useQuery({
    queryKey: ["myOrders", activeStatus],
    queryFn: async () => {
      if (!token) return null;
      const response = await axios.get<OrdersResponse>(
        `${API_BASE_URL}/order/my-order`,
        {
          params: {
            status: activeStatus, // API akan memfilter status di server
            page: 1,
            limit: 10,
          },
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return response.data;
    },
    enabled: !!token,
  });

  const orders = orderData?.data?.orders || [];

  // --- CLIENT SIDE FILTERING (SEARCH MENU NAME) ---
  const filteredOrders = orders.filter((order) => {
    if (!searchQuery) return true;
    
    const lowerQuery = searchQuery.toLowerCase();

    // Cek apakah ada Item Menu yang sesuai dengan pencarian
    const hasMatchingMenu = order.restaurants.some((r) => 
      r.items.some(item => item.menuName.toLowerCase().includes(lowerQuery))
    );

    // Optional: Cek juga nama restoran agar UX lebih baik
    const hasMatchingResto = order.restaurants.some((r) => 
      r.restaurant.name.toLowerCase().includes(lowerQuery)
    );

    return hasMatchingMenu || hasMatchingResto;
  });

  // --- HANDLERS ---
  const handleLogout = () => {
    dispatch(logout());
    navigate("/auth");
  };

  const handleGiveReview = (orderId: number) => {
    navigate(`/review/${orderId}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
      <Header />

      {/* --- MAIN CONTAINER --- */}
      <main className="w-full max-w-[1200px] mx-auto mt-32 mb-20 px-4 md:px-8 flex flex-col lg:flex-row gap-8">
        
        {/* === COLUMN KIRI: SIDEBAR === */}
        <aside className="w-full lg:w-[240px] shrink-0 h-fit bg-white rounded-2xl p-5 flex flex-col gap-6 shadow-sm border border-gray-100">
           
           <div className="flex items-center gap-3 overflow-hidden">
              <img 
                src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || "User"}`} 
                alt="Avatar" 
                className="w-12 h-12 rounded-full object-cover bg-gray-100 shrink-0"
              />
              <span className="text-lg font-bold text-[#0A0D12] truncate">
                {user?.name || "Guest"}
              </span>
           </div>

           <div className="w-full h-px bg-gray-200" />

           <div className="flex flex-col gap-4">
              <button className="flex items-center gap-3 text-md font-medium text-[#0A0D12] hover:text-primary-100 transition">
                 <img src="/marker-pin.png" alt="Address" className="w-6 h-6 object-contain" />
                 <span>Delivery Address</span>
              </button>

              <button className="flex items-center gap-3 text-md font-bold text-primary-100 transition">
                 <img src="/myorder_icon.png" alt="Orders" className="w-6 h-6 object-contain" />
                 <span>My Orders</span>
              </button>

              <button 
                onClick={handleLogout}
                className="flex items-center gap-3 text-md font-medium text-[#0A0D12] hover:text-red-600 transition"
              >
                 <img src="/logout.png" alt="Logout" className="w-6 h-6 object-contain" />
                 <span>Logout</span>
              </button>
           </div>

        </aside>

        {/* === COLUMN KANAN: CONTENT === */}
        <div className="flex-1 flex flex-col gap-6 min-w-0">
           
           <h1 className="text-4xl font-extrabold text-[#0A0D12]">
             My Orders
           </h1>

           <div className="w-full bg-white rounded-2xl p-6 flex flex-col gap-5 shadow-sm border border-gray-100">
              
              {/* REVISI LAYOUT: Flex Column agar Filter di bawah Search */}
              <div className="flex flex-col gap-4">
                 
                 {/* 1. Search Box (Full Width) */}
                 <div className="w-full h-11 rounded-full border border-neutral-300 flex items-center px-4 gap-2">
                    <Search className="text-gray-400 w-5 h-5 shrink-0" />
                    <input 
                      type="text" 
                      placeholder="Search my order by menu name..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="flex-1 bg-transparent outline-none text-sm font-medium text-[#0A0D12] placeholder-gray-400 min-w-0"
                    />
                 </div>

                 {/* 2. Status Filters (Di Bawah Search Box) */}
                 <div className="flex items-center gap-2 overflow-x-auto w-full pb-2 scrollbar-hide">
                    {ORDER_STATUSES.map((status) => (
                      <button
                        key={status.value}
                        onClick={() => setActiveStatus(status.value)}
                        className={clsx(
                          "min-w-[101px] h-[46px] rounded-full px-4 border text-sm font-semibold whitespace-nowrap transition",
                          activeStatus === status.value 
                            ? "bg-[#0A0D12] text-white border-[#0A0D12]" 
                            : "bg-white text-[#0A0D12] border-neutral-300 hover:bg-gray-50"
                        )}
                      >
                        {status.label}
                      </button>
                    ))}
                 </div>

              </div>

              {/* Order List */}
              <div className="flex flex-col gap-4 mt-2">
                 
                 {isLoading && (
                   <div className="flex justify-center py-10">
                     <Loader2 className="animate-spin text-primary-100 w-8 h-8" />
                   </div>
                 )}

                 {!isLoading && filteredOrders.length === 0 && (
                   <div className="text-center py-10 text-gray-500 font-medium">
                     {searchQuery 
                        ? `No orders found matching "${searchQuery}"`
                        : `No orders found in "${activeStatus || 'All'}" status.`
                     }
                   </div>
                 )}

                 {!isLoading && filteredOrders.map((order) => (
                    order.restaurants.map((restoGroup, idx) => (
                      <div 
                        key={`${order.id}-${idx}`}
                        className="w-full bg-white rounded-2xl p-5 shadow-[0px_0px_20px_0px_#CBCACA40] flex flex-col gap-4 border border-gray-100"
                      >
                         
                         {/* Restaurant Header */}
                         <div className="flex items-center gap-3">
                            <img 
                              src={restoGroup.restaurant.logo} 
                              alt="Logo" 
                              className="w-8 h-8 rounded-full object-cover bg-gray-50 shrink-0"
                            />
                            <span className="text-lg font-bold text-[#0A0D12] truncate">
                              {restoGroup.restaurant.name}
                            </span>
                         </div>

                         {/* Menu Items */}
                         {restoGroup.items.map((item, itemIdx) => (
                           <div key={itemIdx} className="flex items-center gap-4">
                              <img 
                                src={item.image} 
                                alt={item.menuName} 
                                className="w-20 h-20 rounded-xl object-cover bg-gray-100 shrink-0"
                              />
                              <div className="flex flex-col gap-1 flex-1 min-w-0">
                                 {/* Highlight Menu Name */}
                                 <span className="text-md font-bold text-[#0A0D12] truncate">
                                   {item.menuName}
                                 </span>
                                 <span className="text-md font-medium text-gray-500 truncate">
                                   {item.quantity} x {formatRupiah(item.price)}
                                 </span>
                              </div>
                           </div>
                         ))}

                         <div className="w-full h-px bg-neutral-300" />

                         {/* Bottom Section */}
                         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            
                            <div className="flex flex-col">
                               <span className="text-md font-medium text-[#0A0D12]">Total</span>
                               <span className="text-xl font-extrabold text-[#0A0D12]">
                                 {formatRupiah(order.pricing.totalPrice)}
                               </span>
                            </div>

                            {/* Give Review Button */}
                            {["done", "delivered"].includes(order.status) && (
                              <button 
                                onClick={() => handleGiveReview(order.id)}
                                className="w-full md:w-[240px] h-12 bg-primary-100 rounded-full text-white font-bold text-md hover:bg-red-700 transition shadow-md active:scale-95 shrink-0"
                              >
                                Give Review
                              </button>
                            )}

                         </div>

                      </div>
                    ))
                 ))}

              </div>

           </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}