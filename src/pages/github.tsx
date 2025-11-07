"use client";

import React, { useState } from "react";
import Image from "next/image";

const github : React.FC = () => {
  // ✅ Add all your image paths here
  const images: string[] = [
    "/image/githubnote/github_page-0001.png",
    "/image/githubnote/github_page-0002.jpg",
    "/image/githubnote/github_page-0003.jpg",
    "/image/githubnote/github_page-0004.jpg",
    "/image/githubnote/github_page-0005.jpg",
    "/image/githubnote/github_page-0006.jpg",
    "/image/githubnote/github_page-0007.jpg",
    "/image/githubnote/github_page-0008.jpg",
    "/image/githubnote/github_page-0009.jpg",
    "/image/githubnote/github_page-0010.jpg",
    "/image/githubnote/github_page-0011.jpg",
    "/image/githubnote/github_page-0012.jpg",
    "/image/githubnote/github_page-0013.jpg",
    "/image/githubnote/github_page-0014.jpg",
    "/image/githubnote/github_page-0015.jpg",
    "/image/githubnote/github_page-0016.jpg",
    "/image/githubnote/github_page-0017.jpg",
    "/image/githubnote/github_page-0018.jpg",
    "/image/githubnote/github_page-0019.jpg",
    "/image/githubnote/github_page-0020.jpg",
    "/image/githubnote/github_page-0021.jpg",
    "/image/githubnote/github_page-0022.jpg",
    "/image/githubnote/github_page-0023.jpg",
    "/image/githubnote/github_page-0024.jpg",
    "/image/githubnote/github_page-0025.jpg",
    "/image/githubnote/github_page-0026.jpg",
    "/image/githubnote/github_page-0027.jpg",
    "/image/githubnote/github_page-0028.jpg",
    "/image/githubnote/github_page-0029.jpg",
    "/image/githubnote/github_page-0030.jpg",
    "/image/githubnote/github_page-0031.jpg",
    "/image/githubnote/github_page-0032.jpg",
    "/image/githubnote/github_page-0033.jpg",
    "/image/githubnote/github_page-0034.jpg",
    "/image/githubnote/github_page-0035.jpg",
    "/image/githubnote/github_page-0036.jpg",
    "/image/githubnote/github_page-0037.jpg",
    "/image/githubnote/github_page-0038.jpg",
    "/image/githubnote/github_page-0039.jpg",
    "/image/githubnote/github_page-0040.jpg",
    "/image/githubnote/github_page-0041.jpg",
    "/image/githubnote/github_page-0042.jpg",
    "/image/githubnote/github_page-0043.jpg",
    "/image/githubnote/github_page-0044.jpg",
    "/image/githubnote/github_page-0045.jpg",
    "/image/githubnote/github_page-0046.jpg",
    "/image/githubnote/github_page-0047.jpg",
    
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
    <div className="flex flex-col items-center justify-center min-h-screen bg-black px-50"> 
      <h1 style={{color:"blue"}}    className="text-3xl font-bold mb-6 text-black-700">
        📸 GITHUB NOTES (✍️BY INDER)
      </h1>

      {/* Image Frame */}
      <div className="relative w-full max-w-xl h-80 border-4 border-black-300 rounded-2xl overflow-hidden shadow-lg bg-white flex items-center justify-center">
        <Image
          src={images[currentIndex]}
          alt={`Image ${currentIndex + 1}`}
          width={900}
          height={570}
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

export default github;
