import { motion } from "motion/react";
import { useState } from "react";

interface Photo {
  src: string;
  caption?: string;
  date?: string;
}

interface BookPageProps {
  chapter: string;
  photos: Photo[];
  onPhotoClick: (photo: Photo) => void;
}

export function BookPage({ chapter, photos, onPhotoClick }: BookPageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl w-full"
      >
        {/* Chapter Title */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-12"
        >
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[#4a3f35] mb-4">
            {chapter}
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#8b6f5c] to-transparent mx-auto" />
        </motion.div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="group cursor-pointer"
              onClick={() => onPhotoClick(photo)}
            >
              {/* Polaroid Style Frame */}
              <div className="bg-white p-4 md:p-6 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 rotate-1 group-hover:rotate-0"
                style={{
                  boxShadow: "8px 8px 20px rgba(74, 63, 53, 0.2)",
                }}
              >
                {/* Photo */}
                <div className="aspect-[4/3] overflow-hidden rounded bg-gray-100">
                  <img
                    src={photo.src}
                    alt={photo.caption || "Memory"}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Caption Area */}
                <div className="mt-4 min-h-[60px]">
                  {photo.caption && (
                    <p className="font-['Cormorant_Garamond'] text-lg text-[#4a3f35] text-center italic">
                      {photo.caption}
                    </p>
                  )}
                  {photo.date && (
                    <p className="font-['Inter'] text-sm text-[#7a6b5d] text-center mt-1">
                      {photo.date}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
