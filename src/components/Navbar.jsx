import React from "react";

const Navbar = () => {
  return (
    <nav
      className="absolute top-0 left-0 right-0 z-50 flex justify-between items-center 
                 px-6 py-4 md:px-12 md:py-6 text-white font-medium 
                 bg-transparent backdrop-blur-sm"
    >
     
      <a href="/" className="flex items-center space-x-2">
        {/* <div className="w-8 h-8 bg-[#E54823] rounded-full flex items-center justify-center text-xl font-bold shadow-md">
          F
        </div> */}
      </a>

      
      <div className="hidden sm:flex space-x-8 text-sm">
        <a href="#club" className="hover:opacity-80 transition">Club</a>
        <a href="#resources" className="hover:opacity-80 transition">Resources</a>
        <a href="#app" className="hover:opacity-80 transition">App</a>
        <a href="#familyoffice" className="hover:opacity-80 transition">Family office</a>
      </div>

      
      <div className="flex items-center space-x-3 text-sm">
        <button className="px-3 py-1.5 hover:opacity-80 transition">Sign in</button>
        <button
          className="px-4 py-1.5 bg-black/70 text-white rounded-md shadow-md 
                     transition duration-300 hover:bg-black"
        >
          Become a member
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
