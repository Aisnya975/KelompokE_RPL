import React from "react";
import { motion } from "framer-motion";
import { dishesData } from "../../data/dishes";
import DishesCard from "./DishesCard";

const Dishes = ({ category = "all" }) => {
  // 1. Logika Filter: Memastikan perbandingan string aman (case-insensitive)
  const filtered =
    category === "all"
      ? dishesData
      : dishesData.filter((dish) => 
          dish.category.toLowerCase() === category.toLowerCase()
        );

  return (
    <div
      id="dishes"
      // 2. PERBAIKAN POSISI: Ditambah pt-48 agar judul tidak tertutup Navbar Putih
      className="min-h-screen flex flex-col items-center lg:px-32 px-5 bg-[#0a0a0c] relative overflow-hidden pt-48 pb-20"
    >
      {/* Efek Cahaya Ambient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brightColor/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Judul Nusantara Modern */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16 relative z-10"
      >
        <h1 className="text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter leading-tight">
          Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-brightColor to-orange-500">Special Dishes</span>
        </h1>
        <div className="w-20 h-[3px] bg-brightColor mx-auto mt-4 shadow-[0_0_15px_#ff4500]"></div>
      </motion.div>

      {/* Grid Menu */}
      <div className="flex flex-wrap gap-10 justify-center relative z-10 w-full">
        {filtered.length > 0 ? (
          filtered.map((dish) => (
            <motion.div
              key={dish.id}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <DishesCard dish={dish} />
            </motion.div>
          ))
        ) : (
          <div className="text-center py-20 text-white/20">
             {/* Pesan jika kategori kosong */}
            <p className="text-2xl font-black uppercase italic tracking-widest">Database Empty</p>
            <p className="text-brightColor text-[10px] font-bold uppercase mt-2">Kategori "{category}" belum tersedia</p>
          </div>
        )}
      </div>

      {/* Background Decoration Text */}
      <div className="absolute bottom-10 left-10 text-[10vw] font-black text-white/[0.01] select-none pointer-events-none uppercase">
        Authentic
      </div>
    </div>
  );
};

export default Dishes;