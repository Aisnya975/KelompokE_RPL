import React, { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Review from "./pages/Review";
import Booking from "./pages/Booking"; 
import Dishes from "./components/menu/Dishes";

function App() {
  const location = useLocation();
  const [category, setCategory] = useState("all");

  // Perbaikan: gunakan toLowerCase() agar pengecekan path lebih aman
  const hideLayout = location.pathname.toLowerCase() === "/booking"; 

  return (
    <>
      {/* 1. Kirim setCategory ke Navbar */}
      {!hideLayout && <Navbar setCategory={setCategory} />}
      
      <main className="bg-[#0a0a0c]"> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/review" element={<Review />} />
          
          {/* 2. SOLUSI FILTER: Gunakan satu pintu untuk /menu.
               Kita kirimkan 'category' dari state sebagai props utama.
          */}
          <Route path="/menu" element={<Dishes category={category} />} />
          
          {/* Jalur cadangan jika user mengetik manual di URL */}
          <Route path="/menu/:category" element={<Dishes category={category} />} />
          
          <Route path="/booking" element={<Booking />} /> 
        </Routes>
      </main>
      
      {!hideLayout && <Footer />}
    </>
  );
}

export default App;