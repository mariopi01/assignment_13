// // import { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { useSelector } from "react-redux";
// // import { useQuery } from "@tanstack/react-query";
// // import axios from "axios";
// // import { MapPin, Minus, Plus, Loader2 } from "lucide-react";
// // import { clsx } from "clsx";

// // import { RootState } from "@/redux/store";
// // import Header from "@/components/Header";
// // import Footer from "@/components/Footer";

// // // --- TYPES (Reusing logic from Cart) ---
// // interface CartItem {
// //   id: number;
// //   menu: {
// //     id: number;
// //     foodName: string;
// //     price: number;
// //     type: string;
// //     image: string;
// //   };
// //   quantity: number;
// //   itemTotal: number;
// // }

// // interface CartGroup {
// //   restaurant: {
// //     id: number;
// //     name: string;
// //     logo: string;
// //   };
// //   items: CartItem[];
// //   subtotal: number;
// // }

// // interface CartResponse {
// //   success: boolean;
// //   message: string;
// //   data: {
// //     cart: CartGroup[];
// //   };
// // }

// // // --- STATIC DATA ---
// // const PAYMENT_METHODS = [
// //   { id: "bni", name: "Bank Negara Indonesia", logo: "/bni.png" }, 
// //   { id: "bri", name: "Bank Rakyat Indonesia", logo: "/bri.png" },
// //   { id: "bca", name: "Bank Central Asia", logo: "/bca.png" },
// //   { id: "mandiri", name: "Bank Mandiri", logo: "/mandiri.png" },
// // ];

// // const DELIVERY_FEE = 10000;
// // const SERVICE_FEE = 1000;

// // // --- UTILS ---
// // const formatRupiah = (num: number) => {
// //   return new Intl.NumberFormat("id-ID", {
// //     style: "currency",
// //     currency: "IDR",
// //     maximumFractionDigits: 0,
// //   }).format(num);
// // };

// // export default function Checkout() {
// //   const navigate = useNavigate();
// //   const { token } = useSelector((state: RootState) => state.auth);
  
// //   const [selectedPayment, setSelectedPayment] = useState<string>("");

// //   // --- FETCH CART DATA ---
// //   const { data: cartData, isLoading } = useQuery({
// //     queryKey: ["cart"],
// //     queryFn: async () => {
// //       if (!token) return null;
// //       const response = await axios.get<CartResponse>(
// //         "https://restaurant-be-400174736012.asia-southeast2.run.app/api/cart",
// //         { headers: { Authorization: `Bearer ${token}` } }
// //       );
// //       return response.data;
// //     },
// //     enabled: !!token,
// //   });

// //   // Ambil Cart Group Pertama untuk Checkout (Simulasi Single Order)
// //   const checkoutGroup = cartData?.data?.cart?.[0];
// //   const items = checkoutGroup?.items || [];
// //   const subtotal = checkoutGroup?.subtotal || 0;
// //   const grandTotal = subtotal + DELIVERY_FEE + SERVICE_FEE;

// //   // --- HANDLERS ---
// //   const handleBuy = () => {
// //     if (!selectedPayment) {
// //       alert("Please select a payment method.");
// //       return;
// //     }
// //     // Simulasi Transaksi Sukses
// //     alert("Payment Successful! Thank you for ordering.");
// //     // navigate('/order-status'); // Contoh redirect
// //   };

// //   const handleAddItem = (restoId: number) => {
// //     navigate(`/restaurant/${restoId}`);
// //   };

// //   if (isLoading) {
// //     return (
// //       <div className="flex justify-center items-center min-h-screen bg-gray-50">
// //         <Loader2 className="animate-spin text-primary-100 w-10 h-10" />
// //       </div>
// //     );
// //   }

// //   // Jika cart kosong
// //   if (!checkoutGroup) {
// //      return (
// //        <div className="min-h-screen bg-gray-50 flex flex-col">
// //          <Header />
// //          <div className="flex-1 flex flex-col items-center justify-center gap-4">
// //             <h2 className="text-2xl font-bold text-[#0A0D12]">Your cart is empty</h2>
// //             <button onClick={() => navigate('/')} className="text-primary-100 font-bold hover:underline">
// //                 Go to Home
// //             </button>
// //          </div>
// //          <Footer />
// //        </div>
// //      );
// //   }

// //   return (
// //     <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
// //       <Header />

// //       {/* --- MAIN CONTAINER --- */}
// //       {/* Width 1000px, Centered */}
// //       <main className="w-full lg:w-[1000px] mx-auto mt-32 mb-20 px-4 lg:px-0 flex flex-col gap-6">
        
// //         {/* 1. TEXT CHECKOUT */}
// //         <h1 className="text-4xl font-extrabold text-[#0A0D12]">
// //           Checkout
// //         </h1>

// //         <div className="flex flex-col lg:flex-row gap-6">
          
// //           {/* === COLUMN 1 (LEFT) === */}
// //           <div className="flex flex-col gap-6">
             
// //              {/* 2. DELIVERY ADDRESS CARD */}
// //              {/* Width 590px */}
// //              <div className="w-full lg:w-[590px] h-auto lg:h-[201px] bg-white rounded-2xl p-5 shadow-[0px_0px_20px_0px_#CBCACA40] flex flex-col gap-[21px]">
                
// //                 {/* a. Icon + Title */}
// //                 <div className="flex items-center gap-2">
// //                    {/* Placeholder Icon */}
// //                    <div className="w-6 h-6 flex items-center justify-center">
// //                      <MapPin className="text-primary-100" fill="currentColor" size={24}/>
// //                    </div>
// //                    <span className="text-lg font-extrabold text-[#0A0D12]">
// //                      Delivery Address
// //                    </span>
// //                 </div>

// //                 {/* b & c. Address Info */}
// //                 <div className="flex flex-col gap-1">
// //                    <p className="text-md text-[#0A0D12]">
// //                      Jl. Sudirman No. 25, Jakarta Pusat, 10220
// //                    </p>
// //                    <p className="text-md text-[#0A0D12]">
// //                      0812-3456-7890
// //                    </p>
// //                 </div>

// //                 {/* Button Change */}
// //                 <button className="w-[120px] h-10 rounded-[100px] border border-neutral-300 text-sm font-bold text-[#0A0D12] hover:bg-gray-50 transition flex items-center justify-center gap-2">
// //                   Change
// //                 </button>

// //              </div>

// //              {/* 3. ORDER ITEMS CARD */}
// //              {/* Width 590px, Height Adjust content */}
// //              <div className="w-full lg:w-[590px] bg-white rounded-2xl p-5 shadow-[0px_0px_20px_0px_#CBCACA40] flex flex-col gap-5">
                
// //                 {/* a. Restaurant Header */}
// //                 <div className="flex items-center justify-between">
// //                    <div className="flex items-center gap-3">
// //                       <img 
// //                         src={checkoutGroup.restaurant.logo} 
// //                         alt="Resto Logo" 
// //                         className="w-8 h-8 rounded-full object-cover bg-gray-50"
// //                       />
// //                       <span className="text-lg font-bold text-[#0A0D12]">
// //                         {checkoutGroup.restaurant.name}
// //                       </span>
// //                    </div>
// //                    <button 
// //                      onClick={() => handleAddItem(checkoutGroup.restaurant.id)}
// //                      className="text-primary-100 text-sm font-bold hover:underline"
// //                    >
// //                      Add item
// //                    </button>
// //                 </div>

// //                 {/* Divider */}
// //                 <hr className="border-[#E9EAEB]" />

// //                 {/* b. Item List */}
// //                 <div className="flex flex-col gap-6">
// //                    {items.map((item) => (
// //                       <div key={item.id} className="flex items-center justify-between">
                         
// //                          {/* Menu Info */}
// //                          <div className="flex items-center gap-4">
// //                             <img 
// //                               src={item.menu.image} 
// //                               alt={item.menu.foodName} 
// //                               className="w-20 h-20 rounded-xl object-cover bg-gray-100"
// //                             />
// //                             <div className="flex flex-col gap-1">
// //                                <span className="text-md font-bold text-[#0A0D12]">
// //                                  {item.menu.foodName}
// //                                </span>
// //                                <span className="text-lg font-extrabold text-[#0A0D12]">
// //                                  {formatRupiah(item.menu.price)}
// //                                </span>
// //                             </div>
// //                          </div>

// //                          {/* Quantity Controls (Visual Only for Checkout) */}
// //                          <div className="flex items-center gap-3">
// //                             <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-[#0A0D12]">
// //                                <Minus size={16} />
// //                             </button>
// //                             <span className="text-md font-bold text-[#0A0D12] w-4 text-center">
// //                                {item.quantity}
// //                             </span>
// //                             <button className="w-8 h-8 rounded-full bg-[#0A0D12] text-white flex items-center justify-center">
// //                                <Plus size={16} />
// //                             </button>
// //                          </div>

// //                       </div>
// //                    ))}
// //                 </div>

// //              </div>

// //           </div>

// //           {/* === COLUMN 2 (RIGHT - PAYMENT) === */}
// //           {/* Width 390px */}
// //           <div className="w-full lg:w-[390px] h-fit bg-white rounded-2xl px-0 py-5 shadow-[0px_0px_20px_0px_#CBCACA40] flex flex-col gap-4">
             
// //              {/* a. Header Payment */}
// //              <div className="px-5 flex items-center justify-between">
// //                 <span className="text-lg font-extrabold text-[#0A0D12]">
// //                   Payment Method
// //                 </span>
// //                 {/* Selector dummy for header? Usually hidden, but per request: */}
// //                 <div className="w-4 h-4 rounded-full border-[1.6px] border-[#A4A7AE]"></div>
// //              </div>

// //              {/* b-e. Payment List */}
// //              {PAYMENT_METHODS.map((method, index) => (
// //                <div key={method.id} className="flex flex-col gap-4">
// //                   {/* Item Row */}
// //                   <div 
// //                     className="px-5 flex items-center justify-between cursor-pointer group"
// //                     onClick={() => setSelectedPayment(method.id)}
// //                   >
// //                      <div className="flex items-center gap-3">
// //                         {/* Mock Image Box if no real image */}
// //                         <div className="w-8 h-5 flex items-center justify-center bg-gray-100 rounded">
// //                            {/* Replace src with method.logo if available */}
// //                            <span className="text-[8px] font-bold text-gray-500 uppercase">{method.id}</span>
// //                         </div>
// //                         <span className="text-md font-medium text-[#0A0D12]">
// //                           {method.name}
// //                         </span>
// //                      </div>
                     
// //                      {/* Selector Circle */}
// //                      <div className={clsx(
// //                         "w-5 h-5 rounded-full border-[1.6px] flex items-center justify-center transition-all",
// //                         selectedPayment === method.id 
// //                           ? "border-primary-100" 
// //                           : "border-[#A4A7AE]"
// //                      )}>
// //                         {selectedPayment === method.id && (
// //                           <div className="w-2.5 h-2.5 bg-primary-100 rounded-full" />
// //                         )}
// //                      </div>
// //                   </div>

// //                   {/* Horizontal Line (except last item) */}
// //                   {index < PAYMENT_METHODS.length - 1 && (
// //                      <div className="mx-5 h-px bg-[#E9EAEB]" />
// //                   )}
// //                </div>
// //              ))}

// //              {/* Garis Putus-putus Divider */}
// //              <div className="w-full px-5">
// //                 <div className="w-full h-px border-t border-dashed border-neutral-300" />
// //              </div>

// //              {/* f. Payment Summary Title */}
// //              <div className="px-5">
// //                <span className="text-lg font-extrabold text-[#0A0D12]">
// //                  Payment Summary
// //                </span>
// //              </div>

// //              {/* g-j. Details */}
// //              <div className="px-5 flex flex-col gap-2">
                
// //                 {/* Price (Items) */}
// //                 <div className="flex justify-between items-center">
// //                    <span className="text-md text-[#0A0D12]">
// //                      Price ({items.length} Items)
// //                    </span>
// //                    <span className="text-md font-bold text-[#0A0D12]">
// //                      {formatRupiah(subtotal)}
// //                    </span>
// //                 </div>

// //                 {/* Delivery Fee */}
// //                 <div className="flex justify-between items-center">
// //                    <span className="text-md text-[#0A0D12]">
// //                      Delivery Fee
// //                    </span>
// //                    <span className="text-md font-bold text-[#0A0D12]">
// //                      {formatRupiah(DELIVERY_FEE)}
// //                    </span>
// //                 </div>

// //                 {/* Service Fee */}
// //                 <div className="flex justify-between items-center">
// //                    <span className="text-md text-[#0A0D12]">
// //                      Service Fee
// //                    </span>
// //                    <span className="text-md font-bold text-[#0A0D12]">
// //                      {formatRupiah(SERVICE_FEE)}
// //                    </span>
// //                 </div>

// //                 {/* Total */}
// //                 <div className="flex justify-between items-center mt-2">
// //                    <span className="text-md font-bold text-[#0A0D12]">
// //                      Total
// //                    </span>
// //                    <span className="text-md font-bold text-[#0A0D12]">
// //                      {formatRupiah(grandTotal)}
// //                    </span>
// //                 </div>

// //              </div>

// //              {/* k. Buy Button */}
// //              <div className="px-5 mt-2">
// //                <button 
// //                  onClick={handleBuy}
// //                  className="w-full h-12 bg-primary-100 rounded-[100px] text-white font-bold text-md hover:bg-red-700 transition shadow-lg active:scale-95"
// //                >
// //                  Buy
// //                </button>
// //              </div>

// //           </div>

// //         </div>

// //       </main>

// //       <Footer />
// //     </div>
// //   );
// // }


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import axios from "axios";
// import { MapPin, Minus, Plus, Loader2 } from "lucide-react";
// import { clsx } from "clsx";

// import { RootState } from "@/redux/store";
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";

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
//   };
// }

// // --- STATIC DATA ---
// const PAYMENT_METHODS = [
//   { id: "bni", name: "Bank Negara Indonesia", logo: "/bni.png" }, 
//   { id: "bri", name: "Bank Rakyat Indonesia", logo: "/bri.png" },
//   { id: "bca", name: "Bank Central Asia", logo: "/bca.png" },
//   { id: "mandiri", name: "Bank Mandiri", logo: "/mandiri.png" },
// ];

// const DELIVERY_FEE = 10000;
// const SERVICE_FEE = 1000;

// // --- UTILS ---
// const formatRupiah = (num: number) => {
//   return new Intl.NumberFormat("id-ID", {
//     style: "currency",
//     currency: "IDR",
//     maximumFractionDigits: 0,
//   }).format(num);
// };

// export default function Checkout() {
//   const navigate = useNavigate();
//   const queryClient = useQueryClient();
//   const { token } = useSelector((state: RootState) => state.auth);
  
//   const [selectedPayment, setSelectedPayment] = useState<string>("");

//   // --- 1. FETCH CART DATA ---
//   const { data: cartData, isLoading } = useQuery({
//     queryKey: ["cart"],
//     queryFn: async () => {
//       if (!token) return null;
//       const response = await axios.get<CartResponse>(
//         "https://restaurant-be-400174736012.asia-southeast2.run.app/api/cart",
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       return response.data;
//     },
//     enabled: !!token,
//   });

//   // --- 2. UPDATE QUANTITY MUTATION ---
//   const updateQuantityMutation = useMutation({
//     mutationFn: async ({ id, quantity }: { id: number; quantity: number }) => {
//       const response = await axios.put(
//         `https://restaurant-be-400174736012.asia-southeast2.run.app/api/cart/${id}`,
//         { quantity },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       return response.data;
//     },
//     onSuccess: () => {
//       // Refresh data cart agar harga total terupdate otomatis
//       queryClient.invalidateQueries({ queryKey: ["cart"] });
//     },
//     onError: (error) => {
//       console.error("Failed to update quantity:", error);
//       alert("Failed to update item quantity.");
//     }
//   });

//   // Ambil Cart Group Pertama untuk Checkout (Simulasi Single Order)
//   const checkoutGroup = cartData?.data?.cart?.[0];
//   const items = checkoutGroup?.items || [];
//   const subtotal = checkoutGroup?.subtotal || 0;
//   const grandTotal = subtotal + DELIVERY_FEE + SERVICE_FEE;

//   // --- HANDLERS ---
  
//   const handleQuantityChange = (itemId: number, currentQty: number, change: number) => {
//     const newQty = currentQty + change;
//     // Cegah quantity kurang dari 1 (karena API delete terpisah, di checkout biasanya minimal 1)
//     if (newQty < 1) return;
    
//     updateQuantityMutation.mutate({ id: itemId, quantity: newQty });
//   };

//   const handleBuy = () => {
//     if (!selectedPayment) {
//       alert("Please select a payment method.");
//       return;
//     }
//     alert("Payment Successful! Thank you for ordering.");
//   };

//   const handleAddItem = (restoId: number) => {
//     navigate(`/restaurant/${restoId}`);
//   };

//   if (isLoading) {
//     return (
//       <div className="flex justify-center items-center min-h-screen bg-gray-50">
//         <Loader2 className="animate-spin text-primary-100 w-10 h-10" />
//       </div>
//     );
//   }

//   // Jika cart kosong
//   if (!checkoutGroup) {
//      return (
//        <div className="min-h-screen bg-gray-50 flex flex-col">
//          <Header />
//          <div className="flex-1 flex flex-col items-center justify-center gap-4">
//             <h2 className="text-2xl font-bold text-[#0A0D12]">Your cart is empty</h2>
//             <button onClick={() => navigate('/')} className="text-primary-100 font-bold hover:underline">
//                 Go to Home
//             </button>
//          </div>
//          <Footer />
//        </div>
//      );
//   }

//   return (
//     <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
//       <Header />

//       {/* --- MAIN CONTAINER --- */}
//       <main className="w-full lg:w-[1000px] mx-auto mt-32 mb-20 px-4 lg:px-0 flex flex-col gap-6">
        
//         {/* 1. TEXT CHECKOUT */}
//         <h1 className="text-4xl font-extrabold text-[#0A0D12]">
//           Checkout
//         </h1>

//         <div className="flex flex-col lg:flex-row gap-6">
          
//           {/* === COLUMN 1 (LEFT) === */}
//           <div className="flex flex-col gap-6">
             
//              {/* 2. DELIVERY ADDRESS CARD */}
//              <div className="w-full lg:w-[590px] h-auto lg:h-[201px] bg-white rounded-2xl p-5 shadow-[0px_0px_20px_0px_#CBCACA40] flex flex-col gap-[21px]">
                
//                 {/* a. Icon + Title */}
//                 <div className="flex items-center gap-2">
//                    <div className="w-6 h-6 flex items-center justify-center">
//                      <MapPin className="text-primary-100" fill="currentColor" size={24}/>
//                    </div>
//                    <span className="text-lg font-extrabold text-[#0A0D12]">
//                      Delivery Address
//                    </span>
//                 </div>

//                 {/* b & c. Address Info */}
//                 <div className="flex flex-col gap-1">
//                    <p className="text-md text-[#0A0D12]">
//                      Jl. Sudirman No. 25, Jakarta Pusat, 10220
//                    </p>
//                    <p className="text-md text-[#0A0D12]">
//                      0812-3456-7890
//                    </p>
//                 </div>

//                 {/* Button Change */}
//                 <button className="w-[120px] h-10 rounded-[100px] border border-neutral-300 text-sm font-bold text-[#0A0D12] hover:bg-gray-50 transition flex items-center justify-center gap-2">
//                   Change
//                 </button>

//              </div>

//              {/* 3. ORDER ITEMS CARD */}
//              <div className="w-full lg:w-[590px] bg-white rounded-2xl p-5 shadow-[0px_0px_20px_0px_#CBCACA40] flex flex-col gap-5">
                
//                 {/* a. Restaurant Header */}
//                 <div className="flex items-center justify-between">
//                    <div className="flex items-center gap-3">
//                       <img 
//                         src={checkoutGroup.restaurant.logo} 
//                         alt="Resto Logo" 
//                         className="w-8 h-8 rounded-full object-cover bg-gray-50"
//                       />
//                       <span className="text-lg font-bold text-[#0A0D12]">
//                         {checkoutGroup.restaurant.name}
//                       </span>
//                    </div>
//                    <button 
//                      onClick={() => handleAddItem(checkoutGroup.restaurant.id)}
//                      className="text-primary-100 text-sm font-bold hover:underline"
//                    >
//                      Add item
//                    </button>
//                 </div>

//                 {/* Divider */}
//                 <hr className="border-[#E9EAEB]" />

//                 {/* b. Item List */}
//                 <div className="flex flex-col gap-6">
//                    {items.map((item) => (
//                       <div key={item.id} className="flex items-center justify-between">
                         
//                          {/* Menu Info */}
//                          <div className="flex items-center gap-4">
//                             <img 
//                               src={item.menu.image} 
//                               alt={item.menu.foodName} 
//                               className="w-20 h-20 rounded-xl object-cover bg-gray-100"
//                             />
//                             <div className="flex flex-col gap-1">
//                                <span className="text-md font-bold text-[#0A0D12]">
//                                  {item.menu.foodName}
//                                </span>
//                                <span className="text-lg font-extrabold text-[#0A0D12]">
//                                  {formatRupiah(item.menu.price)}
//                                </span>
//                             </div>
//                          </div>

//                          {/* Quantity Controls (Functional) */}
//                          <div className="flex items-center gap-3">
//                             <button 
//                               onClick={() => handleQuantityChange(item.id, item.quantity, -1)}
//                               disabled={updateQuantityMutation.isPending || item.quantity <= 1}
//                               className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-[#0A0D12] disabled:opacity-50 hover:bg-gray-50 transition"
//                             >
//                                <Minus size={16} />
//                             </button>
                            
//                             <span className="text-md font-bold text-[#0A0D12] w-4 text-center">
//                                {item.quantity}
//                             </span>
                            
//                             <button 
//                               onClick={() => handleQuantityChange(item.id, item.quantity, 1)}
//                               disabled={updateQuantityMutation.isPending}
//                               className="w-8 h-8 rounded-full bg-[#0A0D12] text-white flex items-center justify-center disabled:opacity-50 hover:bg-black/90 transition"
//                             >
//                                <Plus size={16} />
//                             </button>
//                          </div>

//                       </div>
//                    ))}
//                 </div>

//              </div>

//           </div>

//           {/* === COLUMN 2 (RIGHT - PAYMENT) === */}
//           <div className="w-full lg:w-[390px] h-fit bg-white rounded-2xl px-0 py-5 shadow-[0px_0px_20px_0px_#CBCACA40] flex flex-col gap-4">
             
//              {/* a. Header Payment */}
//              <div className="px-5 flex items-center justify-between">
//                 <span className="text-lg font-extrabold text-[#0A0D12]">
//                   Payment Method
//                 </span>
//                 <div className="w-4 h-4 rounded-full border-[1.6px] border-[#A4A7AE]"></div>
//              </div>

//              {/* b-e. Payment List */}
//              {PAYMENT_METHODS.map((method, index) => (
//                <div key={method.id} className="flex flex-col gap-4">
//                   <div 
//                     className="px-5 flex items-center justify-between cursor-pointer group"
//                     onClick={() => setSelectedPayment(method.id)}
//                   >
//                      <div className="flex items-center gap-3">
//                         <div className="w-8 h-5 flex items-center justify-center bg-gray-100 rounded">
//                            <span className="text-[8px] font-bold text-gray-500 uppercase">{method.id}</span>
//                         </div>
//                         <span className="text-md font-medium text-[#0A0D12]">
//                           {method.name}
//                         </span>
//                      </div>
                     
//                      <div className={clsx(
//                         "w-5 h-5 rounded-full border-[1.6px] flex items-center justify-center transition-all",
//                         selectedPayment === method.id 
//                           ? "border-primary-100" 
//                           : "border-[#A4A7AE]"
//                      )}>
//                         {selectedPayment === method.id && (
//                           <div className="w-2.5 h-2.5 bg-primary-100 rounded-full" />
//                         )}
//                      </div>
//                   </div>

//                   {index < PAYMENT_METHODS.length - 1 && (
//                      <div className="mx-5 h-px bg-[#E9EAEB]" />
//                   )}
//                </div>
//              ))}

//              {/* Divider */}
//              <div className="w-full px-5">
//                 <div className="w-full h-px border-t border-dashed border-neutral-300" />
//              </div>

//              {/* f. Payment Summary */}
//              <div className="px-5">
//                <span className="text-lg font-extrabold text-[#0A0D12]">
//                  Payment Summary
//                </span>
//              </div>

//              <div className="px-5 flex flex-col gap-2">
//                 <div className="flex justify-between items-center">
//                    <span className="text-md text-[#0A0D12]">
//                      Price ({items.length} Items)
//                    </span>
//                    <span className="text-md font-bold text-[#0A0D12]">
//                      {formatRupiah(subtotal)}
//                    </span>
//                 </div>

//                 <div className="flex justify-between items-center">
//                    <span className="text-md text-[#0A0D12]">
//                      Delivery Fee
//                    </span>
//                    <span className="text-md font-bold text-[#0A0D12]">
//                      {formatRupiah(DELIVERY_FEE)}
//                    </span>
//                 </div>

//                 <div className="flex justify-between items-center">
//                    <span className="text-md text-[#0A0D12]">
//                      Service Fee
//                    </span>
//                    <span className="text-md font-bold text-[#0A0D12]">
//                      {formatRupiah(SERVICE_FEE)}
//                    </span>
//                 </div>

//                 <div className="flex justify-between items-center mt-2">
//                    <span className="text-md font-bold text-[#0A0D12]">
//                      Total
//                    </span>
//                    <span className="text-md font-bold text-[#0A0D12]">
//                      {formatRupiah(grandTotal)}
//                    </span>
//                 </div>
//              </div>

//              {/* k. Buy Button */}
//              <div className="px-5 mt-2">
//                <button 
//                  onClick={handleBuy}
//                  className="w-full h-12 bg-primary-100 rounded-[100px] text-white font-bold text-md hover:bg-red-700 transition shadow-lg active:scale-95"
//                >
//                  Buy
//                </button>
//              </div>

//           </div>

//         </div>

//       </main>

//       <Footer />
//     </div>
//   );
// }


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { MapPin, Minus, Plus, Loader2 } from "lucide-react";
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
  };
}

// --- STATIC DATA (Pastikan file ini ada di folder /public) ---
const PAYMENT_METHODS = [
  { id: "bni", name: "Bank Negara Indonesia", logo: "/bni.png" }, 
  { id: "bri", name: "Bank Rakyat Indonesia", logo: "/bri.png" },
  { id: "bca", name: "Bank Central Asia", logo: "/bca.png" },
  { id: "mandiri", name: "Bank Mandiri", logo: "/mandiri.png" },
];

const DELIVERY_FEE = 10000;
const SERVICE_FEE = 1000;

// --- UTILS ---
const formatRupiah = (num: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(num);
};

export default function Checkout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { token } = useSelector((state: RootState) => state.auth);
  
  const [selectedPayment, setSelectedPayment] = useState<string>("");

  // --- 1. FETCH CART DATA ---
  const { data: cartData, isLoading } = useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      if (!token) return null;
      const response = await axios.get<CartResponse>(
        "https://restaurant-be-400174736012.asia-southeast2.run.app/api/cart",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return response.data;
    },
    enabled: !!token,
  });

  // --- 2. UPDATE QUANTITY MUTATION ---
  const updateQuantityMutation = useMutation({
    mutationFn: async ({ id, quantity }: { id: number; quantity: number }) => {
      const response = await axios.put(
        `https://restaurant-be-400174736012.asia-southeast2.run.app/api/cart/${id}`,
        { quantity },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (error) => {
      console.error("Failed to update quantity:", error);
      alert("Failed to update item quantity.");
    }
  });

  // Ambil Cart Group Pertama
  const checkoutGroup = cartData?.data?.cart?.[0];
  const items = checkoutGroup?.items || [];
  const subtotal = checkoutGroup?.subtotal || 0;
  const grandTotal = subtotal + DELIVERY_FEE + SERVICE_FEE;

  // --- HANDLERS ---
  const handleQuantityChange = (itemId: number, currentQty: number, change: number) => {
    const newQty = currentQty + change;
    if (newQty < 1) return;
    updateQuantityMutation.mutate({ id: itemId, quantity: newQty });
  };

  const handleBuy = () => {
    if (!selectedPayment) {
      alert("Please select a payment method.");
      return;
    }
    alert("Payment Successful! Thank you for ordering.");
  };

  const handleAddItem = (restoId: number) => {
    navigate(`/restaurant/${restoId}`);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <Loader2 className="animate-spin text-primary-100 w-10 h-10" />
      </div>
    );
  }

  if (!checkoutGroup) {
     return (
       <div className="min-h-screen bg-gray-50 flex flex-col">
         <Header />
         <div className="flex-1 flex flex-col items-center justify-center gap-4">
            <h2 className="text-2xl font-bold text-[#0A0D12]">Your cart is empty</h2>
            <button onClick={() => navigate('/')} className="text-primary-100 font-bold hover:underline">
                Go to Home
            </button>
         </div>
         <Footer />
       </div>
     );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
      <Header />

      {/* --- MAIN CONTAINER --- */}
      <main className="w-full lg:w-[1000px] mx-auto mt-32 mb-20 px-4 lg:px-0 flex flex-col gap-6">
        
        {/* 1. TEXT CHECKOUT */}
        <h1 className="text-4xl font-extrabold text-[#0A0D12]">
          Checkout
        </h1>

        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* === COLUMN 1 (LEFT) === */}
          <div className="flex flex-col gap-6">
             
             {/* 2. DELIVERY ADDRESS CARD */}
             <div className="w-full lg:w-[590px] h-auto lg:h-[201px] bg-white rounded-2xl p-5 shadow-[0px_0px_20px_0px_#CBCACA40] flex flex-col gap-[21px]">
                
                <div className="flex items-center gap-2">
                   <div className="w-6 h-6 flex items-center justify-center">
                     <MapPin className="text-primary-100" fill="currentColor" size={24}/>
                   </div>
                   <span className="text-lg font-extrabold text-[#0A0D12]">
                     Delivery Address
                   </span>
                </div>

                <div className="flex flex-col gap-1">
                   <p className="text-md text-[#0A0D12]">
                     Jl. Sudirman No. 25, Jakarta Pusat, 10220
                   </p>
                   <p className="text-md text-[#0A0D12]">
                     0812-3456-7890
                   </p>
                </div>

                <button className="w-[120px] h-10 rounded-[100px] border border-neutral-300 text-sm font-bold text-[#0A0D12] hover:bg-gray-50 transition flex items-center justify-center gap-2">
                  Change
                </button>

             </div>

             {/* 3. ORDER ITEMS CARD */}
             <div className="w-full lg:w-[590px] bg-white rounded-2xl p-5 shadow-[0px_0px_20px_0px_#CBCACA40] flex flex-col gap-5">
                
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-3">
                      <img 
                        src={checkoutGroup.restaurant.logo} 
                        alt="Resto Logo" 
                        className="w-8 h-8 rounded-full object-cover bg-gray-50"
                      />
                      <span className="text-lg font-bold text-[#0A0D12]">
                        {checkoutGroup.restaurant.name}
                      </span>
                   </div>
                   <button 
                     onClick={() => handleAddItem(checkoutGroup.restaurant.id)}
                     className="text-primary-100 text-sm font-bold hover:underline"
                   >
                     Add item
                   </button>
                </div>

                <hr className="border-neutral-200" />

                <div className="flex flex-col gap-6">
                   {items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between">
                         <div className="flex items-center gap-4">
                            <img 
                              src={item.menu.image} 
                              alt={item.menu.foodName} 
                              className="w-20 h-20 rounded-xl object-cover bg-gray-100"
                            />
                            <div className="flex flex-col gap-1">
                               <span className="text-md font-bold text-[#0A0D12]">
                                 {item.menu.foodName}
                               </span>
                               <span className="text-lg font-extrabold text-[#0A0D12]">
                                 {formatRupiah(item.menu.price)}
                               </span>
                            </div>
                         </div>

                         <div className="flex items-center gap-3">
                            <button 
                              onClick={() => handleQuantityChange(item.id, item.quantity, -1)}
                              disabled={updateQuantityMutation.isPending || item.quantity <= 1}
                              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-[#0A0D12] disabled:opacity-50 hover:bg-gray-50 transition"
                            >
                               <Minus size={16} />
                            </button>
                            
                            <span className="text-md font-bold text-[#0A0D12] w-4 text-center">
                               {item.quantity}
                            </span>
                            
                            <button 
                              onClick={() => handleQuantityChange(item.id, item.quantity, 1)}
                              disabled={updateQuantityMutation.isPending}
                              className="w-8 h-8 rounded-full bg-[#0A0D12] text-white flex items-center justify-center disabled:opacity-50 hover:bg-black/90 transition"
                            >
                               <Plus size={16} />
                            </button>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* === COLUMN 2 (RIGHT - PAYMENT) === */}
          <div className="w-full lg:w-[390px] h-fit bg-white rounded-2xl px-0 py-5 shadow-[0px_0px_20px_0px_#CBCACA40] flex flex-col gap-4">
             
             <div className="px-5 flex items-center justify-between">
                <span className="text-lg font-extrabold text-[#0A0D12]">
                  Payment Method
                </span>
                
             </div>

             {PAYMENT_METHODS.map((method, index) => (
               <div key={method.id} className="flex flex-col gap-4">
                  <div 
                    className="px-5 flex items-center justify-between cursor-pointer group"
                    onClick={() => setSelectedPayment(method.id)}
                  >
                     <div className="flex items-center gap-3">
                        {/* UPDATE: Menggunakan tag IMG untuk logo bank */}
                        <img 
                          src={method.logo} 
                          alt={method.name}
                          className="w-[46px] h-[28px] object-contain"
                        />
                        <span className="text-md font-medium text-[#0A0D12]">
                          {method.name}
                        </span>
                     </div>
                     
                     <div className={clsx(
                        "w-5 h-5 rounded-full border-[1.6px] flex items-center justify-center transition-all",
                        selectedPayment === method.id 
                          ? "border-primary-100" 
                          : "border-[#A4A7AE]"
                     )}>
                        {selectedPayment === method.id && (
                          <div className="w-2.5 h-2.5 bg-primary-100 rounded-full" />
                        )}
                     </div>
                  </div>

                  {index < PAYMENT_METHODS.length - 1 && (
                     <div className="mx-5 h-px bg-[#E9EAEB]" />
                  )}
               </div>
             ))}

             <div className="w-full px-5">
                <div className="w-full h-px border-t border-dashed border-neutral-300" />
             </div>

             <div className="px-5">
               <span className="text-lg font-extrabold text-[#0A0D12]">
                 Payment Summary
               </span>
             </div>

             <div className="px-5 flex flex-col gap-2">
                <div className="flex justify-between items-center">
                   <span className="text-md text-[#0A0D12]">
                     Price ({items.length} Items)
                   </span>
                   <span className="text-md font-bold text-[#0A0D12]">
                     {formatRupiah(subtotal)}
                   </span>
                </div>

                <div className="flex justify-between items-center">
                   <span className="text-md text-[#0A0D12]">
                     Delivery Fee
                   </span>
                   <span className="text-md font-bold text-[#0A0D12]">
                     {formatRupiah(DELIVERY_FEE)}
                   </span>
                </div>

                <div className="flex justify-between items-center">
                   <span className="text-md text-[#0A0D12]">
                     Service Fee
                   </span>
                   <span className="text-md font-bold text-[#0A0D12]">
                     {formatRupiah(SERVICE_FEE)}
                   </span>
                </div>

                <div className="flex justify-between items-center mt-2">
                   <span className="text-md font-bold text-[#0A0D12]">
                     Total
                   </span>
                   <span className="text-md font-bold text-[#0A0D12]">
                     {formatRupiah(grandTotal)}
                   </span>
                </div>
             </div>

             <div className="px-5 mt-2">
               <button 
                 onClick={handleBuy}
                 className="w-full h-12 bg-primary-100 rounded-[100px] text-white font-bold text-md hover:bg-red-700 transition shadow-lg active:scale-95"
               >
                 Buy
               </button>
             </div>

          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}