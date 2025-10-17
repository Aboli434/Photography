import React from "react";
import create from "../assets/create.png"
import Join from "../assets/Join.png"
import startgettingleads from "../assets/startgettingleads.png"

const cards = [
  {
    title: "Join Photographers4u",
    bgImage: Join,
  },
  {
    title: "Create Account",
    bgImage: create,
  },
  {
    title: "Start Getting Leads",
    bgImage: startgettingleads,
  },
];

const CardSection = () => {
  return (
    <div className="w-full font-sans">
      <div className="w-full bg-black py-12 px-4 sm:px-6 lg:px-16">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl text-white font-bold text-center mb-4 font-montserrat">
          what do we offer?
        </h2>
        
        <p className="text-lg text-gray-400 text-center max-w-2xl mx-auto mb-16 font-montserrat">
          We are building a platform for photographers to get clients and manage leads.
        </p>

        <div className="flex flex-col lg:flex-row justify-center gap-8 items-start font-montserrat">
          {cards.map((card, index) => (
            <div
              key={index}
              className="w-full max-w-sm lg:w-1/3 rounded-lg overflow-hidden bg-black text-white 
                         transition-transform duration-300 ease-in-out hover:scale-[1.03] hover:shadow-xl hover:shadow-gray-900/50 group font-montserrat"
            >
              <div
                className="w-full h-64 bg-gray-700 bg-cover bg-center font-montserrat" 
                style={{
                  backgroundImage: `url(${card.bgImage})`,
                }}
              >
                <div
                  className="w-full h-full transition-all duration-500 ease-in-out"
                  style={{
                    filter: 'grayscale(100%)',
                    transition: 'filter 0.5s ease-in-out',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.filter = 'grayscale(0%)'}
                  onMouseLeave={(e) => e.currentTarget.style.filter = 'grayscale(100%)'}
                >
                </div>
              </div>

              <div 
                className="p-5 bg-gray-900 border border-gray-900 rounded-b-lg h-40 
                           transition-colors duration-300 ease-in-out hover:bg-gray-800 font-montserrat"
              >
                <p className="text-sm font-semibold uppercase text-gray-300 mb-2">
                  {card.step}
                </p>
                <h3 className="text-xl font-Normal font-montserrat">
                  {card.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CardSection;
