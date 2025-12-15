import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";
import { logout } from "@/redux/slices/authSlice";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Profile() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);

  // --- HANDLERS ---
  const handleLogout = () => {
    dispatch(logout());
    navigate("/auth");
  };

  const handleUpdateProfile = () => {
    alert("Fitur Update Profile akan segera hadir!");
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
      <Header />

      {/* --- CONTAINER UTAMA --- */}
      
      <main className="w-full max-w-[796px] mx-auto mt-32 mb-20 px-4 md:px-0 flex flex-col md:flex-row gap-8">
        
        {/* === 1. COLUMN KIRI (SIDEBAR) === */}
        
        <aside className="w-full md:w-[240px] h-fit md:h-[274px] bg-white rounded-[16px] p-[20px] flex flex-col gap-[24px] shadow-sm border border-gray-100 shrink-0">
           
           {/* a. Avatar + Name */}
           <div className="flex items-center gap-3 overflow-hidden">
              <img 
                src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || "User"}`} 
                alt="Avatar" 
                className="w-[48px] h-[48px] rounded-full object-cover bg-gray-100 shrink-0"
              />
              <span className="text-lg font-bold text-[#0A0D12] truncate">
                {user?.name || "Guest"}
              </span>
           </div>

           {/* Garis Pembatas Horizontal */}
           <div className="w-full h-px bg-[#E9EAEB]" />

           {/* Menu Buttons */}
           <div className="flex flex-col gap-4">
              
              {/* b. Delivery Address */}
              <button 
                onClick={() => navigate('/checkout')} // Shortcut ke checkout untuk ganti alamat
                className="flex items-center gap-3 text-md font-medium text-[#0A0D12] hover:text-primary-100 transition group"
              >
                 <img src="/marker-pin.png" alt="Address" className="w-6 h-6 object-contain opacity-70 group-hover:opacity-100 transition" />
                 <span>Delivery Address</span>
              </button>

              {/* c. My Orders */}
              <button 
                onClick={() => navigate('/orders')}
                className="flex items-center gap-3 text-md font-medium text-[#0A0D12] hover:text-primary-100 transition group"
              >
                 <img src="/myorder_icon.png" alt="Orders" className="w-6 h-6 object-contain opacity-70 group-hover:opacity-100 transition" />
                 <span>My Orders</span>
              </button>

              {/* d. Logout */}
              <button 
                onClick={handleLogout}
                className="flex items-center gap-3 text-md font-medium text-[#0A0D12] hover:text-red-600 transition group"
              >
                 <img src="/logout.png" alt="Logout" className="w-6 h-6 object-contain opacity-70 group-hover:opacity-100 transition" />
                 <span>Logout</span>
              </button>
           </div>

        </aside>

        {/* === 2. COLUMN KANAN (PROFILE CONTENT) === */}
        
        <div className="flex flex-col gap-6">
           
           {/* a. Text "Profile" */}
           <h1 className="text-3xl font-extrabold text-[#0A0D12]">
             Profile
           </h1>

           {/* b. Container Detail Profile */}
           
           <div className="w-full md:w-[524px] h-auto md:h-[298px] bg-white rounded-[16px] p-[20px] flex flex-col gap-[24px] shadow-sm border border-gray-100">
              
              {/* User Avatar (64x64) */}
              <div className="flex items-center gap-4">
                <img 
                  src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || "User"}`} 
                  alt="Profile Avatar" 
                  className="w-[64px] h-[64px] rounded-full object-cover bg-gray-100"
                />
              </div>

              {/* Info Details */}
              <div className="flex flex-col gap-4">
                
                {/* Name */}
                <div className="flex justify-between items-center">
                   <span className="text-md font-medium text-[#0A0D12]">Name</span>
                   <span className="text-md font-medium text-[#0A0D12] opacity-70">
                     {user?.name || "-"}
                   </span>
                </div>

                {/* Email */}
                <div className="flex justify-between items-center">
                   <span className="text-md font-medium text-[#0A0D12]">Email</span>
                   <span className="text-md font-medium text-[#0A0D12] opacity-70">
                     {user?.email || "user@example.com"}
                   </span>
                </div>

                {/* Nomor Handphone */}
                <div className="flex justify-between items-center">
                   <span className="text-md font-medium text-[#0A0D12]">Nomor Handphone</span>
                   <span className="text-md font-medium text-[#0A0D12] opacity-70">
                     0812-3456-7890
                   </span>
                </div>

              </div>

              {/* Button Update Profile */}
              {/* Width: 484px (524 - 40 padding), Height: 44px */}
              <button 
                onClick={handleUpdateProfile}
                className="w-full h-[44px] bg-[#C12116] rounded-[100px] text-white font-bold text-md hover:bg-red-700 transition shadow-md active:scale-95 flex items-center justify-center gap-2"
              >
                Update Profile
              </button>

           </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}