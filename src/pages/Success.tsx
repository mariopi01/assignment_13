import { useLocation, useNavigate } from "react-router-dom";
import { clsx } from "clsx";

// --- UTILS ---
const formatRupiah = (num: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(num);
};

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

export default function Success() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Ambil data dari state navigasi (dikirim dari Checkout)
  // Fallback data dummy jika user akses langsung url /success
  const transaction = location.state || {
    date: new Date(),
    paymentMethodName: "Bank Central Asia",
    totalItems: 3,
    subtotal: 100000,
    deliveryFee: 10000,
    serviceFee: 1000,
    grandTotal: 111000
  };

  const handleSeeOrders = () => {
    // Arahkan ke halaman My Orders (atau Home jika belum ada)
    navigate("/");
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center py-10 font-sans">
      
      {/* --- CONTAINER UTAMA --- */}
      {/* Width 428px sesuai request */}
      <div className="w-[428px] flex flex-col gap-[28px] items-center">
        
        {/* 1. Header: Logo + Text */}
        <div className="flex items-center gap-2">
           <img 
             src="/foody_logo.png" 
             alt="Foody Logo" 
             className="w-8 h-8 object-contain"
           />
           <span className="font-extrabold text-2xl text-[#0A0D12]">
             Foody
           </span>
        </div>

        {/* 2. Success Card Container */}
        {/* Width 428px */}
        <div className="w-full bg-white rounded-[16px] p-[20px] shadow-[0px_0px_20px_0px_#CBCACA40] flex flex-col gap-[16px]">
           
           {/* a. Icon Centang & Headlines */}
           <div className="flex flex-col items-center text-center gap-4">
              <div className="relative">
                 {/* Pastikan centang.png ada di public, atau ganti dengan icon Lucide */}
                 <img 
                   src="/centang.png" 
                   alt="Success" 
                   className="w-[53px] h-[53px] object-contain"
                 />
              </div>

              <div className="flex flex-col gap-2">
                 {/* b. Title */}
                 <h2 className="text-xl font-extrabold text-[#0A0D12]">
                   Payment Success
                 </h2>
                 {/* c. Subtitle */}
                 <p className="text-md text-[#0A0D12]">
                   Your payment has been successfully processed.
                 </p>
              </div>
           </div>

           {/* d. Garis Putus-putus */}
           <div className="w-full h-px border-t border-dashed border-gray-300 my-1" />

           {/* INFO SECTION 1 */}
           <div className="flex flex-col gap-4">
              
              {/* e. Date */}
              <div className="flex justify-between items-center">
                 <span className="text-md text-[#0A0D12]">Date</span>
                 <span className="text-md font-bold text-[#0A0D12]">
                   {formatDate(new Date(transaction.date))}
                 </span>
              </div>

              {/* f. Payment Method */}
              <div className="flex justify-between items-center">
                 <span className="text-md text-[#0A0D12]">Payment Method</span>
                 <span className="text-md font-bold text-[#0A0D12]">
                   {transaction.paymentMethodName}
                 </span>
              </div>

              {/* g. Price Items */}
              <div className="flex justify-between items-center">
                 <span className="text-md text-[#0A0D12]">
                   Price ({transaction.totalItems} items)
                 </span>
                 <span className="text-md font-bold text-[#0A0D12]">
                   {formatRupiah(transaction.subtotal)}
                 </span>
              </div>

              {/* h. Delivery Fee */}
              <div className="flex justify-between items-center">
                 <span className="text-md text-[#0A0D12]">Delivery Fee</span>
                 <span className="text-md font-bold text-[#0A0D12]">
                   {formatRupiah(transaction.deliveryFee)}
                 </span>
              </div>

              {/* i. Service Fee */}
              <div className="flex justify-between items-center">
                 <span className="text-md text-[#0A0D12]">Service Fee</span>
                 <span className="text-md font-bold text-[#0A0D12]">
                   {formatRupiah(transaction.serviceFee)}
                 </span>
              </div>

           </div>

           {/* j. Garis Putus-putus */}
           <div className="w-full h-px border-t border-dashed border-gray-300 my-1" />

           {/* k. Total */}
           <div className="flex justify-between items-center">
               <span className="text-md font-bold text-[#0A0D12]">Total</span>
               <span className="text-lg font-extrabold text-[#0A0D12]">
                 {formatRupiah(transaction.grandTotal)}
               </span>
           </div>

           {/* l. Button See My Orders */}
           <button 
             onClick={handleSeeOrders}
             className="w-full h-[48px] bg-primary-100 rounded-[100px] text-white font-bold text-md mt-4 hover:bg-red-700 transition shadow-lg active:scale-95"
           >
             See My Orders
           </button>

        </div>

      </div>
    </div>
  );
}