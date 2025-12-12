import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom";
import MainLayout from "@/components/MainLayout";
import AuthPage from "@/AuthPage"; 

import Home from "@/pages/Home";

// import Category from "@/pages/Category";
// import Checkout from "@/pages/Checkout";
// import Detail from "@/pages/Detail";
// import MyCart from "@/pages/MyCart";
// import MyOrders from "@/pages/MyOrders";
// import Profile from "@/pages/Profile";
// import Review from "@/pages/Review";
// import Success from "@/pages/Success";




// --- APP COMPONENT ---

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* 1. Login/Register (Tanpa Header/Footer) */}
        <Route path="/auth" element={<AuthPage />} />

        {/* 7. Success (Tanpa Header/Footer) */}
        {/* <Route path="/success" element={<Success />} /> */}

        {/* HALAMAN DENGAN LAYOUT (Header & Footer) */}
        <Route element={<MainLayout />}>
          {/* 2. Home */}
          <Route path="/" element={<Home />} />
                    
          {/* 3. Detail
          <Route path="/detail/:id" element={<Detail />} />
          
          {/* 4. Category */}
          {/* <Route path="/category" element={<Category />} /> */}
          
          {/* 5. MyCart */}
          {/* <Route path="/cart" element={<MyCart />} /> */}
          
          {/* 6. Checkout */}
          {/* <Route path="/checkout" element={<Checkout />} /> */}
          
          {/* 8. MyOrders */}
          {/* <Route path="/orders" element={<MyOrders />} /> */}
          
          {/* 9. Review */}
          {/* <Route path="/review/:id" element={<Review />} /> */}
          
          {/* 10. Profile */}
          {/* <Route path="/profile" element={<Profile />} /> */} 

        </Route>

        {/* Fallback 404 */}
        <Route path="*" element={<div className="p-10 text-center font-bold">404 - Page Not Found</div>} />

      </Routes>
    </BrowserRouter>
  );
}