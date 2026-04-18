import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom"; // 1. Import useNavigate
import InputField from "../components/InputField"; 

const Booking = () => {
  const navigate = useNavigate(); // 2. Inisialisasi hook navigate
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    guests: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBooking = (e) => {
    e.preventDefault();
    console.log("Data Reservasi:", formData);
    
    // 3. Tampilkan notifikasi
    alert(`Reservasi Berhasil untuk ${formData.name}! Sistem sedang menjadwalkan meja Anda.`);
    
    // 4. Redirect kembali ke Home ("/") setelah user menekan OK pada alert
    navigate("/");
  };

  return (
    <div className="min-h-screen w-full bg-[#0a0a0c] flex items-center justify-center relative overflow-hidden px-5 py-20">
      
      {/* --- BACKGROUND DECOR --- */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/batik-fleur.png')`, filter: 'invert(1)' }}>
      </div>
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-brightColor/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-orange-600/5 rounded-full blur-[100px]"></div>

      {/* --- FORM CONTAINER --- */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-[500px] bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
      >
        <div className="text-center mb-10">
          <motion.h2 
            initial={{ letterSpacing: "0.1em" }}
            animate={{ letterSpacing: "0.3em" }}
            className="text-brightColor font-black text-3xl uppercase italic"
          >
            Book A Table
          </motion.h2>
          <div className="h-[2px] w-20 bg-brightColor mx-auto mt-2 shadow-[0_0_10px_#ff4500]"></div>
          <p className="text-gray-400 text-sm mt-4 font-light">
            Secure your digital dining experience. <br/>
            <span className="text-[10px] text-gray-600 uppercase tracking-widest">Protocol: Nusantara-Reservation-v3</span>
          </p>
        </div>
        
        <form onSubmit={handleBooking} className="space-y-2">
          <InputField 
            type="text" 
            placeholder="Nama Lengkap" 
            icon="person" 
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          
          <InputField 
            type="email" 
            placeholder="Alamat Email Interface" 
            icon="mail" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <InputField 
               type="number" 
               placeholder="Total Guests" 
               icon="group" 
               name="guests"
               value={formData.guests}
               onChange={handleChange}
               required
             />
             <InputField 
               type="time" 
               placeholder="Jam" 
               icon="schedule" 
               name="time"
               value={formData.time}
               onChange={handleChange}
               required
             />
          </div>

          <InputField 
            type="date" 
            placeholder="Tanggal" 
            icon="calendar_today" 
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />

          <motion.button 
            whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(255, 69, 0, 0.4)" }}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            className="w-full py-4 mt-6 bg-brightColor text-white font-bold uppercase tracking-[0.2em] rounded-xl transition-all duration-300 shadow-lg"
          >
            Confirm Reservation
          </motion.button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center opacity-30">
          <span className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">Data Encrypted</span>
          <div className="flex gap-2">
             <div className="w-1 h-1 bg-brightColor rounded-full animate-ping"></div>
             <div className="w-1 h-1 bg-brightColor rounded-full"></div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Booking;