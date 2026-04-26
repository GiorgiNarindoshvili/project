import React, { useState } from "react";

const Gallery = () => {
  const [selected, setSelected] = useState(null);

  const images = [
    "./GalleryImages/IMG_1659-1-500x500.jpg",
    "./GalleryImages/IMG_1660-1-500x500.jpg",
    "./GalleryImages/IMG_1661-1-500x500.jpg",
    "./GalleryImages/IMG_1662-1-500x500.jpg",
    "./GalleryImages/IMG_1663-1-500x500.jpg",
    "./GalleryImages/IMG_1664-1-500x500.jpg",
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0d0d2b]">
      <div className="max-w-6xl w-full px-6">
        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((src, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl shadow-lg hover:scale-105 transform transition duration-300 cursor-pointer bg-white"
              onClick={() => setSelected(src)}
            >
              <img
                src={src}
                alt={`Gallery item ${index + 1}`}
                className="w-full aspect-square object-cover"
              />
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selected && (
          <div
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-5000"
            onClick={() => setSelected(null)}
          >
            <div className="relative">
              <img
                src={selected}
                alt="Selected"
                className="max-h-[90vh] max-w-[90vw] rounded-lg shadow-2xl"
              />
              <button
                className="absolute top-2 right-2 text-white text-3xl font-bold"
                onClick={() => setSelected(null)}
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
