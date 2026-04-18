import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../components/ui/Button";

// Pastikan file path ini benar!
import chefVideo from "../assets/video/hero-chef.mp4"; 

const Home = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center bg-[#0a0a0c]">
      
      {/* --- 1. BACKGROUND VIDEO SECTION --- */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60" // Opacity agar video menyatu dengan tema dark
        >
          <source src={chefVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* OVERLAY: Gradasi agar teks tetap terbaca tajam */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
      </div>

      {/* --- 2. CONTENT SECTION --- */}
      <div className="relative z-10 w-full lg:px-32 px-5 mt-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full lg:w-3/5 space-y-8"
        >
          {/* Label Atas */}
          <div className="space-y-3">
            <h2 className="text-brightColor tracking-[0.4em] uppercase text-[10px] font-black opacity-90 drop-shadow-[0_0_10px_#ff4500]">
              Authentic Nusantara • Cyber Kitchen
            </h2>
            
            {/* Judul Utama */}
            <h1 className="text-white font-black text-5xl lg:text-8xl leading-[0.9] uppercase italic tracking-tighter">
              The Art of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brightColor to-orange-500">
                Indonesian Soul
              </span>
            </h1>
          </div>

          {/* Deskripsi dengan Border Kiri (Neon Style) */}
          <p className="text-gray-300 text-base md:text-lg border-l-4 border-brightColor pl-6 py-2 max-w-2xl font-medium leading-relaxed bg-white/5 backdrop-blur-sm rounded-r-3xl shadow-2xl">
            Menembus batas tradisi. Rasakan simfoni rempah warisan leluhur yang diproses dengan presisi teknologi kuliner masa depan.
          </p>
          
          {/* Tombol Aksi */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="pt-6"
          >
            <Link to="/menu">
              <Button title="EXPLORE FUTURE MENU" />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* --- 3. DEKORASI FUTURISTIK (Bottom Bar) --- */}
      <div className="absolute bottom-12 left-0 w-full flex items-center gap-6 opacity-20 px-32 md:flex">
        <div className="h-[1px] bg-brightColor w-32 shadow-[0_0_10px_#ff4500]"></div>
        <span className="text-white text-[9px] tracking-[1.5rem] uppercase font-bold">Est. 2026</span>
        <div className="h-[1px] bg-brightColor flex-grow shadow-[0_0_10px_#ff4500]"></div>
      </div>

      {/* Ornamen Pojok */}
      <div className="absolute top-10 right-10 opacity-10 hidden lg:block">
        <div className="w-20 h-20 border-t-2 border-r-2 border-brightColor"></div>
      </div>
    </div>
  );
};

export default Home;