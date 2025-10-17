import React from "react";
import Hero from "./components/Hero";
import CardSection from "./components/CardSection";

function App() {
  return (
    <div 
      className="w-full min-h-screen bg-black flex flex-col items-center 
                 overflow-x-hidden" 
    >
      <Hero />
      <CardSection />
    </div>
  );
}

export default App;