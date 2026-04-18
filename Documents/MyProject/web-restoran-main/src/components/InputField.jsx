import React, { useState } from "react"; // Pastikan baris ini lengkap!

const InputField = ({ type, placeholder, icon, value, onChange, name }) => {
  const [isPasswordShown, setIsPasswordShown] = useState(false);

  return (
    <div className="relative w-full mb-6 h-[54px]">
      <input
        type={isPasswordShown ? 'text' : type}
        placeholder={placeholder}
        value={value}
        name={name}
        onChange={onChange}
        required
        // Gunakan pl-14 (Padding Left 14) supaya teks menjauh dari ikon
        className="w-full h-full outline-none text-[1.06rem] rounded-[0.31rem] border border-[#bfb3f2] pl-14 pr-12 transition-all duration-200 focus:border-[#5F41E4] placeholder:text-[#9284c8] bg-white"
      />

      {/* Icon Utama (Kiri) */}
      <i className="material-symbols-rounded absolute left-4 top-1/2 -translate-y-1/2 text-[#a395e0] pointer-events-none text-[1.4rem]">
        {icon}
      </i>

      {type === 'password' && (
        <i 
          onClick={() => setIsPasswordShown(prevState => !prevState)} 
          className="material-symbols-rounded absolute right-4 top-1/2 -translate-y-1/2 text-[#917DE8] cursor-pointer text-[1.25rem] select-none"
        >
          {isPasswordShown ? 'visibility' : 'visibility_off'}
        </i>
      )}
    </div>
  );
};

export default InputField;