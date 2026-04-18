import React from "react";

const Button = (props) => {
  return (
    // Menghapus div pembungkus agar tombol lebih fleksibel diletakkan di mana saja
    <button 
      className={`px-6 py-1 border-2 border-brightColor text-brightColor font-medium
      hover:bg-brightColor hover:text-white transition-all duration-300 rounded-full
      ${props.className}`} // Memungkinkan kita menambah class tambahan dari luar jika perlu
    >
      {props.title}
    </button>
  );
};

export default Button;