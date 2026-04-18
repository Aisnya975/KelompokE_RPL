import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const ReviewCard = (props) => {
  return (
    <div className="group relative bg-[#1A1B20]/60 backdrop-blur-xl border border-white/10 p-8 rounded-3xl h-full flex flex-col justify-between transition-all duration-500 hover:border-brightColor/50 hover:shadow-[0_0_30px_rgba(255,69,0,0.15)]">
      
      <div>
        <FaQuoteLeft size={20} className="text-brightColor mb-4 opacity-50 group-hover:opacity-100 transition-opacity" />
        <p className="text-gray-300 text-sm lg:text-base leading-relaxed italic font-medium">
          "{props.review}"
        </p>
      </div>

      <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/5">
        <div className="relative">
          <div className="absolute -inset-1 bg-brightColor rounded-full blur-[3px] opacity-0 group-hover:opacity-60 transition-opacity"></div>
          <img 
            className="relative rounded-full w-14 h-14 object-cover border-2 border-[#2A2B32]" 
            src={props.img} 
            alt={props.name} 
          />
        </div>
        <div>
          <h3 className="text-white font-bold text-lg leading-none">{props.name}</h3>
          <div className="flex items-center gap-1.5 mt-1.5">
            <span className="w-1.5 h-1.5 bg-brightColor rounded-full animate-pulse shadow-[0_0_5px_#ff4500]"></span>
            <p className="text-[10px] text-brightColor font-black uppercase tracking-widest">Verified User</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;