import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // Tambahkan useNavigate
import { BiRestaurant, BiChevronDown } from "react-icons/bi";
import { AiOutlineMenuUnfold, AiOutlineClose } from "react-icons/ai";
import Button from "../ui/Button";

const Navbar = ({ setCategory }) => {
  const [menu, setMenu] = useState(false);
  const navigate = useNavigate(); // Hook untuk navigasi manual

  const handleChange = () => {
    setMenu(!menu);
  };

  const closeMenu = () => {
    setMenu(false);
  };

  // Fungsi khusus untuk menangani filter agar lebih stabil
  const handleFilter = (cat) => {
    setCategory(cat.toLowerCase());
    closeMenu();
    navigate("/menu"); // Memastikan user diarahkan ke halaman menu
  };

  return (
    <div className="fixed w-full z-50">
      <div>
        {/* Desktop Navbar - TETAP PUTIH */}
        <div className="flex flex-row justify-between p-5 md:px-32 px-5 bg-white shadow-[0_3px_10px_rgb(0,0,0,0.2)] text-black items-center">
          <Link to="/" className="flex flex-row items-center cursor-pointer">
            <BiRestaurant size={32} className="text-brightColor" />
            <h1 className="text-xl font-bold ml-2 italic">FoodieWeb</h1>
          </Link>

          <nav className="hidden md:flex flex-row items-center text-lg font-medium gap-8">
            <Link to="/" className="hover:text-brightColor transition-all">Home</Link>

            {/* DROPDOWN MENU */}
            <div className="relative group">
              <div className="flex items-center gap-1 cursor-pointer hover:text-brightColor transition-all py-2">
                <span onClick={() => handleFilter("all")}>Dishes</span>
                <BiChevronDown size={20} className="group-hover:rotate-180 transition-transform" />
              </div>

              {/* Dropdown Content */}
              <ul className="absolute hidden group-hover:block bg-white border border-gray-100 rounded-lg p-4 space-y-2 shadow-xl w-44 pt-4 left-0">
                {["Spicy", "Tasty", "Delicious", "Crispy", "All"].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => handleFilter(item)}
                      className="hover:text-brightColor transition-all cursor-pointer block w-full text-left capitalize border-b border-transparent hover:border-gray-100 pb-1"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <Link to="/about" className="hover:text-brightColor transition-all">About</Link>
            <Link to="/review" className="hover:text-brightColor transition-all">Reviews</Link>

            <Link to="/Booking">
              <Button title="Book a Table" />
            </Link>
          </nav>

          {/* Mobile Icon */}
          <div className="md:hidden flex items-center">
            {menu ? (
              <AiOutlineClose size={25} onClick={handleChange} />
            ) : (
              <AiOutlineMenuUnfold size={25} onClick={handleChange} />
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={` ${
            menu ? "translate-x-0" : "-translate-x-full"
          } md:hidden flex flex-col absolute bg-white left-0 top-16 font-semibold text-2xl text-center pt-8 pb-4 gap-8 w-full h-fit transition-transform duration-300 shadow-md`}
        >
          <Link to="/" onClick={closeMenu} className="hover:text-brightColor">Home</Link>
          <button onClick={() => handleFilter("all")} className="hover:text-brightColor font-semibold">Dishes</button>
          <Link to="/about" onClick={closeMenu} className="hover:text-brightColor">About</Link>
          <Link to="/review" onClick={closeMenu} className="hover:text-brightColor">Reviews</Link>
          <div className="pb-4">
            <Link to="/Booking" onClick={closeMenu}>
              <Button title="Book a Table" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;