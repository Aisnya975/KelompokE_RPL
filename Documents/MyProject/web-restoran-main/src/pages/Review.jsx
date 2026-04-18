import React from "react";
import { motion } from "framer-motion";
import ReviewCard from "../components/review/ReviewCard";
import img1 from "../assets/pic1.jpg";
import img2 from "../assets/pic2.jpg";
import img3 from "../assets/pic3.jpg";

const Review = () => {
  const reviews = [
    { img: img1, name: "King Febriyan", text: "Teknologi rasa yang luar biasa! Setiap gigitan memberikan sensasi rempah Nusantara yang diproses dengan presisi masa depan." },
    { img: img2, name: "John Deo", text: "Suasana restorannya sangat futuristik, tapi rasa makanannya tetap autentik seperti masakan rumah." },
    { img: img3, name: "Hanif Toroksa", text: "Presentasi makanannya sangat estetik dengan pencahayaan neon yang pas. Sisi modern budaya Indonesia." },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center md:px-32 px-5 bg-[#0a0a0c] relative overflow-hidden">
      
      {/* 1. UNSUR BUDAYA: Pola Batik Megamendung/Sulur sebagai Background Overlay */}
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none" 
           style={{ 
             backgroundImage: `url('https://www.transparenttextures.com/patterns/batik-fleur.png')`, // Pola tekstur batik
             filter: 'invert(1)' 
           }}>
      </div>

      {/* 2. AKSEN NEON NUSANTARA: Cahaya di pojok dengan warna Wayang/Remang */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-brightColor/20 rounded-full blur-[150px]"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-orange-800/20 rounded-full blur-[130px]"></div>

      {/* HEADER: Judul dengan font yang lebih kuat */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center mb-16 z-10"
      >
        <h2 className="text-brightColor font-bold tracking-[0.5em] text-[10px] uppercase mb-2">Foodieweb</h2>
        <h1 className="text-5xl md:text-6xl font-black text-white uppercase italic leading-none">
          Komentar <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-brightColor to-yellow-500 drop-shadow-[0_0_15px_rgba(255,69,0,0.5)]">Para Bangsawan</span>
        </h1>
        <div className="flex items-center justify-center gap-4 mt-6">
          <div className="h-[2px] w-20 bg-gradient-to-r from-transparent to-brightColor"></div>
          <div className="w-3 h-3 border-2 border-brightColor rotate-45 animate-spin"></div>
          <div className="h-[2px] w-20 bg-gradient-to-l from-transparent to-brightColor"></div>
        </div>
      </motion.div>

      {/* GRID: Review Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 z-10 w-full max-w-7xl">
        {reviews.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2 }}
          >
            <ReviewCard img={item.img} name={item.name} review={item.text} />
          </motion.div>
        ))}
      </div>

      </div>
  );
};

export default Review;