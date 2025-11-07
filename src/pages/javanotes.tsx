"use client";

import React, { useState } from "react";
import Image from "next/image";

const javanotes: React.FC = () => {
  // ✅ Add all your image paths here
  const images: string[] = [
    "/image/javanote/javanotes_page-0001.jpg",
    "/image/javanote/javanotes_page-0002.jpg",
    "/image/javanote/javanotes_page-0003.jpg",
    "/image/javanote/javanotes_page-0004.jpg",
    "/image/javanote/javanotes_page-0005.jpg",
    "/image/javanote/javanotes_page-0006.jpg",
    "/image/javanote/javanotes_page-0007.jpg",
    "/image/javanote/javanotes_page-0008.jpg",
    "/image/javanote/javanotes_page-0009.jpg",
    "/image/javanote/javanotes_page-0010.jpg",
    "/image/javanote/javanotes_page-0011.jpg",
    "/image/javanote/javanotes_page-0012.jpg",
    "/image/javanote/javanotes_page-0013.jpg",
    "/image/javanote/javanotes_page-0014.jpg",
    "/image/javanote/javanotes_page-0015.jpg",
    "/image/javanote/javanotes_page-0016.jpg",
    "/image/javanote/javanotes_page-0017.jpg",
    "/image/javanote/javanotes_page-0018.jpg",
    "/image/javanote/javanotes_page-0019.jpg",
    "/image/javanote/javanotes_page-0020.jpg",
    "/image/javanote/javanotes_page-0021.jpg",
    "/image/javanote/javanotes_page-0022.jpg",
    "/image/javanote/javanotes_page-0023.jpg",
    "/image/javanote/javanotes_page-0024.jpg",
    "/image/javanote/javanotes_page-0025.jpg",
    "/image/javanote/javanotes_page-0026.jpg",
    "/image/javanote/javanotes_page-0027.jpg",
    "/image/javanote/javanotes_page-0028.jpg",
    "/image/javanote/javanotes_page-0029.jpg",
    "/image/javanote/javanotes_page-0030.jpg",
    "/image/javanote/javanotes_page-0031.jpg",
    "/image/javanote/javanotes_page-0032.jpg",
    "/image/javanote/javanotes_page-0033.jpg",
    "/image/javanote/javanotes_page-0034.jpg",
    "/image/javanote/javanotes_page-0035.jpg",
    "/image/javanote/javanotes_page-0036.jpg",
    "/image/javanote/javanotes_page-0037.jpg",
    "/image/javanote/javanotes_page-0038.jpg",
    "/image/javanote/javanotes_page-0039.jpg",
    "/image/javanote/javanotes_page-0040.jpg",
    "/image/javanote/javanotes_page-0041.jpg",
    "/image/javanote/javanotes_page-0042.jpg",
    "/image/javanote/javanotes_page-0043.jpg",
    "/image/javanote/javanotes_page-0044.jpg",
    "/image/javanote/javanotes_page-0045.jpg",
    "/image/javanote/javanotes_page-0046.jpg",
    "/image/javanote/javanotes_page-0047.jpg",
    "/image/javanote/javanotes_page-0048.jpg",
    "/image/javanote/javanotes_page-0049.jpg",
    "/image/javanote/javanotes_page-0050.jpg",
    "/image/javanote/javanotes_page-0051.jpg",
    "/image/javanote/javanotes_page-0052.jpg",
    "/image/javanote/javanotes_page-0053.jpg",
    "/image/javanote/javanotes_page-0054.jpg",
    "/image/javanote/javanotes_page-0055.jpg",
    "/image/javanote/javanotes_page-0056.jpg",
    "/image/javanote/javanotes_page-0057.jpg",
    "/image/javanote/javanotes_page-0058.jpg",
    "/image/javanote/javanotes_page-0059.jpg",
    "/image/javanote/javanotes_page-0060.jpg",
    "/image/javanote/javanotes_page-0061.jpg",
    "/image/javanote/javanotes_page-0062.jpg",
    "/image/javanote/javanotes_page-0063.jpg",
    "/image/javanote/javanotes_page-0064.jpg",
    "/image/javanote/javanotes_page-0065.jpg",
    "/image/javanote/javanotes_page-0066.jpg",
    "/image/javanote/javanotes_page-0067.jpg",
    "/image/javanote/javanotes_page-0068.jpg",
    "/image/javanote/javanotes_page-0069.jpg",
    "/image/javanote/javanotes_page-0070.jpg",
    "/image/javanote/javanotes_page-0071.jpg",
    "/image/javanote/javanotes_page-0072.jpg",
    "/image/javanote/javanotes_page-0073.jpg",
    "/image/javanote/javanotes_page-0074.jpg",
    "/image/javanote/javanotes_page-0075.jpg",
    "/image/javanote/javanotes_page-0076.jpg",
    "/image/javanote/javanotes_page-0077.jpg",
    "/image/javanote/javanotes_page-0078.jpg",
    "/image/javanote/javanotes_page-0079.jpg",
    "/image/javanote/javanotes_page-0080.jpg",
    "/image/javanote/javanotes_page-0081.jpg",
    "/image/javanote/javanotes_page-0082.jpg",
    "/image/javanote/javanotes_page-0083.jpg",
    "/image/javanote/javanotes_page-0084.jpg",
    "/image/javanote/javanotes_page-0085.jpg",
    "/image/javanote/javanotes_page-0086.jpg",
    "/image/javanote/javanotes_page-0087.jpg",
    "/image/javanote/javanotes_page-0088.jpg",
    "/image/javanote/javanotes_page-0089.jpg",
    "/image/javanote/javanotes_page-0090.jpg",
    "/image/javanote/javanotes_page-0091.jpg",
    "/image/javanote/javanotes_page-0092.jpg",
    "/image/javanote/javanotes_page-0093.jpg",
    "/image/javanote/javanotes_page-0094.jpg",
    "/image/javanote/javanotes_page-0095.jpg",
    "/image/javanote/javanotes_page-0096.jpg",
    "/image/javanote/javanotes_page-0097.jpg",
    "/image/javanote/javanotes_page-0098.jpg",
    "/image/javanote/javanotes_page-0099.jpg",
    "/image/javanote/javanotes_page-0100.jpg",
    "/image/javanote/javanotes_page-0101.jpg",
    "/image/javanote/javanotes_page-0102.jpg",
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
        📸 JAVA HANDWRITING NOTES (✍️BY INDER)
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

export default javanotes;
