import React from "react";
import { Link } from "react-router-dom";
import { BsFacebook, BsInstagram } from "react-icons/bs";
import { RiTwitterXFill } from "react-icons/ri";
import { BiRestaurant } from "react-icons/bi";

const Footer = () => {
  return (
    // Menghapus 'rounded-t-[3rem]' agar bentuknya kotak/datar
    <footer className="bg-black text-white mt-0 border-t border-white/10 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
      <div className="flex flex-col md:flex-row justify-between p-8 md:px-32 px-5 gap-10">
        
        {/* Kolom 1: Branding */}
        <div className="w-full md:w-1/4 space-y-4">
          <div className="flex items-center gap-2 text-brightColor">
            <BiRestaurant size={28} />
            <h1 className="font-bold text-2xl tracking-tighter uppercase italic">FoodieWeb</h1>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            Menyatukan simfoni rasa Nusantara dengan sentuhan teknologi masa depan. 
            Setiap hidangan adalah mahakarya evolusi kuliner.
          </p>
          {/* Ikon Sosial Media Futuristik */}
          <div className="flex gap-4 pt-2">
            <BsFacebook size={20} className="hover:text-brightColor transition-all cursor-pointer hover:-translate-y-1" />
            <RiTwitterXFill size={20} className="hover:text-brightColor transition-all cursor-pointer hover:-translate-y-1" />
            <BsInstagram size={20} className="hover:text-brightColor transition-all cursor-pointer hover:-translate-y-1" />
          </div>
        </div>

        {/* Kolom 2: Navigasi */}
        <div className="space-y-4">
          <h1 className="font-bold text-lg text-brightColor uppercase tracking-widest">Links</h1>
          <nav className="flex flex-col gap-3 text-sm text-gray-400">
            <Link to="/menu" className="hover:text-white transition-all">Our Dishes</Link>
            <Link to="/about" className="hover:text-white transition-all">About Tech</Link>
            <Link to="/review" className="hover:text-white transition-all">Transmissions</Link>
            <Link to="/booking" className="hover:text-white transition-all">Reservations</Link>
          </nav>
        </div>

        {/* Kolom 3: Menu Categories */}
        <div className="space-y-4">
          <h1 className="font-bold text-lg text-brightColor uppercase tracking-widest">Specialty</h1>
          <nav className="flex flex-col gap-3 text-sm text-gray-400">
            <p className="hover:text-white transition-all cursor-pointer">Spicy Cyber</p>
            <p className="hover:text-white transition-all cursor-pointer">Tasty Tradition</p>
            <p className="hover:text-white transition-all cursor-pointer">Delicious Digital</p>
          </nav>
        </div>

        {/* Kolom 4: Contact */}
        <div className="space-y-4">
          <h1 className="font-bold text-lg text-brightColor uppercase tracking-widest">Contact</h1>
          <nav className="flex flex-col gap-3 text-sm text-gray-400">
            <p>Bengkulu, Indonesia</p>
            <p className="text-brightColor font-medium">contact@foodieweb.next</p>
            <p>+62 821 1234 5678</p>
          </nav>
        </div>
      </div>

      {/* Bottom Footer / Copyright */}
      <div className="border-t border-white/5 mx-5 md:mx-32">
        <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500 text-center md:text-left">
            © 2026 Developed by 
            <span className="text-brightColor font-bold"> informatika - FT UNIB</span>. 
            All Rights Reserved.
          </p>
          <div className="flex gap-6 text-[10px] text-gray-600 uppercase tracking-widest">
            <span className="hover:text-gray-400 cursor-pointer">Privacy Protocol</span>
            <span className="hover:text-gray-400 cursor-pointer">System Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;