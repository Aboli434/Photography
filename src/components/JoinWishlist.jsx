import React, { useState } from "react";

const JoinWishlist = ({ onCancel }) => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      alert("Please enter your email address.");
      return;
    }
    alert(`Thanks for joining the waitlist, ${email}!`);
    setEmail("");
    onCancel();
  };

  return (
    
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
      <div 
        
        className="bg-white text-black rounded-3xl shadow-2xl w-full max-w-sm sm:max-w-md p-6 sm:p-8 mx-auto relative 
                   transition-all duration-300 ease-in-out" 
      >
        
        
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 text-gray-500 hover:text-black transition focus:outline-none z-10"
          aria-label="Close waitlist form"
        >
          <svg
            className="w-6 h-6" 
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            ></path>
          </svg>
        </button>

        
        
        <h2 className="text-2xl sm:text-3xl font-medium text-center mb-2 mt-2 sm:mt-0">
          Join the Waitlist
        </h2>

        <p className="text-gray-700 text-center text-sm sm:text-base mb-8 px-0 sm:px-2">
          Be the first to know when we launch. Enter your email below.
        </p>

        
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full px-4 py-3 text-base rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black transition placeholder-gray-500"
            required
          />
          <button
            type="submit"
            className="w-full px-4 py-3 bg-black text-white font-bold rounded-xl text-base tracking-wide hover:bg-gray-800 transition-colors duration-200"
          >
            Join Waitlist
          </button>
        </form>
      </div>
    </div>
  );
};

export default JoinWishlist;