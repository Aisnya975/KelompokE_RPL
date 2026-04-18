import React from "react";
import { BsStarFill, BsStarHalf } from "react-icons/bs";
import { motion } from "framer-motion";
import Button from "../ui/Button";

const DishesCard = ({ dish }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="w-full sm:w-[280px] p-6 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2.5rem] group hover:border-brightColor/50 transition-all duration-500 shadow-2xl relative overflow-hidden"
    >
      {/* Aksen Batik Halus di dalam Kartu */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-batik-pattern bg-contain"></div>

      {/* 1. Gambar: Dibuat proporsional & Zoom effect */}
      <div className="relative overflow-hidden rounded-[2rem] h-44 shadow-inner">
        <img 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
          src={dish.image} // Sesuaikan dengan properti 'image' di data.js
          alt={dish.name} 
        />
        {/* Overlay Gradasi Gelap */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/60 to-transparent"></div>
      </div>

      <div className="space-y-4 pt-6 relative z-10">
        {/* 2. Judul: Putih & Bold (Cyberpunk Style) */}
        <h3 className="font-black text-center text-xl text-white uppercase tracking-tighter group-hover:text-brightColor transition-colors duration-300">
          {dish.name}
        </h3>

        {/* Rating Section */}
        <div className="flex flex-row justify-center gap-1">
          {[...Array(4)].map((_, index) => (
            <BsStarFill key={index} className="text-brightColor drop-shadow-[0_0_8px_rgba(255,69,0,0.6)]" />
          ))}
          <BsStarHalf className="text-brightColor" />
        </div>

        {/* 3. Price and Action Section */}
        <div className="flex flex-col items-center justify-center gap-4 border-t border-white/5 pt-5 mt-2">
          <div className="flex items-baseline gap-1">
            <span className="text-[10px] text-gray-500 font-bold uppercase">IDR</span>
            <h3 className="font-black text-2xl text-white tracking-tighter">
              {dish.price}
            </h3>
          </div>
          
          <div className="w-full transform group-hover:scale-105 transition-transform duration-300">
             <Button title="Buy Now" />
          </div>
        </div>
      </div>

      {/* Dekorasi Teknis (Khas Informatika) */}
      <div className="mt-4 flex justify-between items-center opacity-20 group-hover:opacity-40 transition-opacity">
        <span className="text-[7px] text-white font-mono">CODE: {dish.category.toUpperCase()}</span>
        <div className="flex gap-1">
           <div className="w-1 h-1 bg-brightColor rounded-full"></div>
           <div className="w-4 h-[1px] bg-brightColor self-center"></div>
        </div>
      </div>
    </motion.div>
  );
};

export default DishesCard;