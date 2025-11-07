"use client";

import React, { useState } from "react";
import Image from "next/image";

const springboot: React.FC = () => {
  // ✅ Add all your image paths here
  const images: string[] = [
    "/image/springbootnote/SpringBoot_1.jpg",
    "/image/springbootnote/SpringBoot_2.jpg",
    "/image/springbootnote/SpringBoot_3.jpg",
    "/image/springbootnote/SpringBoot_4.jpg",
    "/image/springbootnote/SpringBoot_5.jpg",
    "/image/springbootnote/SpringBoot_6.jpg",
    "/image/springbootnote/SpringBoot_7.jpg",
    "/image/springbootnote/SpringBoot_8.jpg",

    
    
   
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <h1 style={{color:"blue"}}    className="text-3xl font-bold mb-6 text-gray-700">
        📸 SPRING BOOT HANDWRITING NOTES (✍️BY INDER)
      </h1>

      {/* Image Frame */}
      <div className="relative w-full max-w-xl h-80 border-4 border-gray-300 rounded-2xl overflow-hidden shadow-lg bg-white flex items-center justify-center">
        <Image
          src={images[currentIndex]}
          alt={`Image ${currentIndex + 1}`}
          width={900}
          height={550}
          className="object-contain transition-all duration-500"
        />

        {/* Previous Button */}
        <button
          onClick={handlePrev}
          className="absolute left-3 bg-gray-800 text-white px-3 py-2 rounded-full hover:bg-gray-600 transition"
        >
          ◀
        </button>

        {/* Next Button */}
        <button
          onClick={handleNext}
          className="absolute right-3 bg-gray-800 text-white px-3 py-2 rounded-full hover:bg-gray-600 transition"
        >
          ▶
        </button>

        {/* Caption */}
      <p style={{color:"blue",justifyContent:'flex-end',alignItems:'flex-start' ,fontSize:"4em",display:'flex'}}   className="mt-4 text-gray-600">
        Image {currentIndex + 1} of {images.length}
      </p>
      </div>

      
    </div>
  );
};

export default springboot;
