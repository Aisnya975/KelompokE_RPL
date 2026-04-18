import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import img from "../assets/about.jpg";
import Button from "../components/ui/Button";

const About = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row items-center justify-center lg:px-32 px-5 gap-14 bg-[#0a0a0c] relative overflow-hidden py-20">
      
      {/* 1. BACKGROUND DECOR */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
           style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/batik-fleur.png')`, filter: 'invert(1)' }}>
      </div>
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-brightColor/10 rounded-full blur-[120px]"></div>

      {/* 2. BAGIAN GAMBAR */}
      <motion.div 
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative w-full lg:w-1/2 group"
      >
        <div className="absolute -top-4 -left-4 w-20 h-20 border-t-4 border-l-4 border-brightColor z-20"></div>
        <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
          <img src={img} alt="About Digital Heritage" className="w-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] to-transparent opacity-60"></div>
        </div>
      </motion.div>

      {/* 3. KONTEN TEKS */}
      <motion.div 
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full lg:w-1/2 space-y-8 z-10"
      >
        <div className="space-y-2">
          <h4 className="text-brightColor font-bold tracking-[0.4em] uppercase text-xs">The Legacy</h4>
          <h1 className="text-white font-black text-5xl lg:text-6xl leading-tight uppercase italic">
            Evolusi <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brightColor to-yellow-500">Rasa Sejati</span>
          </h1>
        </div>

        <p className="text-gray-400 text-lg leading-relaxed border-l-2 border-brightColor/30 pl-6">
          Berawal dari mimpi empat visioner muda di Universitas Bengkulu, FoodieWeb hadir sebagai jembatan antara resep legendaris leluhur dan teknologi kuliner masa depan.
        </p>

        {/* Teks Tambahan (Learn More) */}
        <AnimatePresence>
          {showMore && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-6 overflow-hidden"
            >
              <div className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
                <h3 className="text-brightColor font-black uppercase text-sm mb-3 italic underline">Sejarah Restoran</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Didirikan pada tahun 2026, FoodieWeb berawal dari sebuah lab riset informatika di Universitas Bengkulu. Proyek ini bertujuan untuk mendigitalkan cita rasa Nusantara agar tidak lekang oleh waktu, menggabungkan data algoritma rasa dengan rempah-rempah organik pilihan.
                </p>
              </div>

              <div className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
                <h3 className="text-brightColor font-black uppercase text-sm mb-3 italic underline">Cyber-Chef Board</h3>
                <ul className="text-gray-300 text-sm space-y-2 font-mono">
                  <li><span className="text-white font-bold">Chef Ahmad Febri Yan</span> - Executive Flavor Architect (G1A024005)</li>
                  <li><span className="text-white font-bold">Chef Naifah Amanda N.</span> - Head of Spices Research (G1A024015)</li>
                  <li><span className="text-white font-bold">Chef Aisyah Azzahrah</span> - Master of Culinary Logic (G1A024033)</li>
                  <li><span className="text-white font-bold">Chef Nayla Viona A.</span> - Aesthetic Food Designer (G1A024045)</li>
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-center lg:justify-start pt-6">
          <button 
            onClick={() => setShowMore(!showMore)}
            className="group relative inline-flex items-center justify-center"
          >
            <Button title={showMore ? "SHOW LESS" : "LEARN MORE"} />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default About;