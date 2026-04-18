import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion"; 
import { dishesData } from "../data/dishes"; 
import DishesCard from "../components/menu/DishesCard";
import { BiSearchAlt } from "react-icons/bi"; 

function Menu() {
  const { category } = useParams(); 
  const [search, setSearch] = useState("");

  const filteredDishes = dishesData.filter((dish) => {
    const matchSearch = dish.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = !category || category === "all"
        ? true
        : dish.category.toLowerCase() === category.toLowerCase();
    return matchSearch && matchCategory;
  });

  return (
    <div className="pt-54 pb-20 px-5 lg:px-32 min-h-screen bg-[#0a0a0c] relative overflow-hidden selection:bg-brightColor selection:text-white">
      
      {/* 1. DEKORASI BACKGROUND: Efek Partikel & Batik */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" 
           style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/batik-fleur.png')`, filter: 'invert(1)' }}>
      </div>
      
      {/* Cahaya Glow di Pojok (Ambient Light) */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-brightColor/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-orange-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* 2. HEADER: Typography yang Lebih Berani */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-14 relative z-10"
      >
        <span className="text-brightColor font-black tracking-[0.6em] text-[9px] uppercase block mb-3 opacity-80">
          Digital Culinary Interface
        </span>
        <h1 className="text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter leading-none">
          {category && category !== "all" ? category : "Katalog "} 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brightColor via-orange-500 to-yellow-500 drop-shadow-[0_0_20px_rgba(255,69,0,0.3)]">
            Nusantara
          </span>
        </h1>
        <div className="flex justify-center items-center gap-4 mt-6">
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-brightColor"></div>
          <div className="w-2 h-2 rotate-45 border border-brightColor shadow-[0_0_10px_#ff4500]"></div>
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-brightColor"></div>
        </div>
      </motion.div>

      {/* 3. SEARCH BAR: Floating Glassmorphism */}
      <div className="flex justify-center mb-20 relative z-20">
        <div className="relative w-full max-w-xl group">
          {/* Animated Glow Border */}
          <div className="absolute -inset-1 bg-gradient-to-r from-brightColor/50 to-orange-600/50 rounded-full blur-md opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          
          <div className="relative flex items-center">
            <BiSearchAlt className="absolute left-6 text-brightColor drop-shadow-[0_0_5px_rgba(255,69,0,0.5)]" size={26} />
            <input
              type="text"
              placeholder="Scan database menu..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/[0.03] border border-white/10 p-5 pl-16 rounded-full text-white text-lg outline-none focus:border-brightColor/50 backdrop-blur-2xl transition-all placeholder:text-gray-600 shadow-2xl focus:shadow-[0_0_30px_rgba(255,69,0,0.1)]"
            />
          </div>
        </div>
      </div>

      {/* 4. GRID MENU: Staggered Motion */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center pb-32 relative z-10"
      >
        <AnimatePresence mode='popLayout'>
          {filteredDishes.length > 0 ? (
            filteredDishes.map((dish, index) => (
              <motion.div
                key={dish.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <DishesCard dish={dish} />
              </motion.div>
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full text-center py-20"
            >
              <div className="inline-block p-10 border border-white/5 bg-white/[0.01] backdrop-blur-md rounded-[3rem]">
                <p className="text-3xl font-black text-white/10 uppercase tracking-[0.5em] italic">
                  Data Not Found
                </p>
                <p className="text-brightColor text-[10px] mt-4 uppercase font-bold tracking-widest animate-pulse">
                  System Error: Menu tidak ditemukan dalam database
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Dekorasi Tambahan Samping */}
      <div className="fixed bottom-10 left-10 opacity-10 pointer-events-none hidden lg:block">
        <p className="text-[10px] text-white font-bold tracking-[1em] uppercase vertical-text">Nusantara V.2026</p>
      </div>
    </div>
  );
}

export default Menu;