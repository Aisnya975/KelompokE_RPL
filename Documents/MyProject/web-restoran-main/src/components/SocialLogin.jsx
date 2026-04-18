import React from "react";

const SocialLogin = () => {
  return (
    <div className="flex gap-[1.31rem] mt-4">
      {/* Tombol Google */}
      <button className="flex items-center justify-center gap-[0.81rem] w-full py-[0.75rem] text-[1rem] font-medium cursor-pointer rounded-[0.31rem] bg-[#F9F8FF] border border-[#D5CBFF] transition-all duration-300 hover:border-[#5F41E4] hover:bg-[#f1eff9]">
        <img 
          src="/google.svg" // Pastikan file google.svg ada di folder 'public'
          alt="Google" 
          className="w-[23px]" 
        />
        Google
      </button>

      {/* Tombol Apple */}
      <button className="flex items-center justify-center gap-[0.81rem] w-full py-[0.75rem] text-[1rem] font-medium cursor-pointer rounded-[0.31rem] bg-[#F9F8FF] border border-[#D5CBFF] transition-all duration-300 hover:border-[#5F41E4] hover:bg-[#f1eff9]">
        <img 
          src="/apple.svg" // Pastikan file apple.svg ada di folder 'public'
          alt="Apple" 
          className="w-[23px]" 
        />
        Apple
      </button>
    </div>
  );
};

export default SocialLogin;