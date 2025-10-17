import React, { useState } from "react";
import JoinWishlist from "./JoinWishlist";
import Heroimg from "../assets/Heroimg.png";

const Hero = () => {
  const [showWaitlist, setShowWaitlist] = useState(false);

  const handleJoinClick = () => setShowWaitlist(true);
  const handleCancel = () => setShowWaitlist(false);

  return (
    <div
      className="relative w-full h-screen flex flex-col items-center text-white overflow-hidden m-0 p-0"
      style={{
        backgroundImage: `url(${Heroimg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10 flex flex-col items-center pt-20 sm:pt-24 px-4 sm:px-6 md:px-8 text-center">
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-2 text-xs sm:text-sm mb-4">
          <div className="flex -space-x-2">
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-white bg-gray-500"></div>
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-white bg-gray-600"></div>
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-white bg-gray-700"></div>
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-white bg-gray-800"></div>
          </div>
          
          <p className="font-semibold leading-tight max-w-[220px] sm:max-w-none text-center sm:text-left">
            400+ Photographers joined. Join us!
          </p>
        </div>
        <h1 className="text-2xl xs:text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-snug sm:leading-tight my-3 px-2 sm:px-0 font-montserrat">
          Join the growing<br/> <span className="font-playfair italic text-yellow-200">Photographer</span>  community
        </h1>
        <h2 className="text-sm xs:text-base sm:text-lg md:text-xl font-medium mb-8 sm:mb-10 opacity-90 px-2 sm:px-0">
          Private club of top Photographers.
        </h2>
        <button
          onClick={handleJoinClick}
          className="px-5 sm:px-8 py-2 sm:py-3 bg-white text-black text-sm sm:text-base font-semibold rounded-md shadow-2xl transition duration-300 hover:bg-gray-200"
        >
          Join Waitlist
        </button>
      </div>
      {showWaitlist && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <JoinWishlist onCancel={handleCancel} />
        </div>
      )}
    </div>
  );
};

export default Hero;
