import { motion } from "motion/react";
import { BookOpen } from "lucide-react";

interface CoverPageProps {
  onOpen: () => void;
}

export function CoverPage({ onOpen }: CoverPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-[#8b6f5c] via-[#6b5544] to-[#4a3f35] z-40"
    >
      {/* Book Cover Design */}
      <motion.div
        initial={{ scale: 0.8, rotateY: -15 }}
        animate={{ scale: 1, rotateY: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative"
        style={{ perspective: "1000px" }}
      >
        <div className="relative bg-[#5a4a3a] rounded-lg shadow-2xl p-12 md:p-20 border-4 border-[#8b6f5c]"
          style={{
            boxShadow: "20px 20px 60px rgba(0,0,0,0.5), inset 0 0 20px rgba(139,111,92,0.3)",
          }}
        >
          {/* Decorative Corner Ornaments */}
          <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-[#8b6f5c] opacity-50" />
          <div className="absolute top-4 right-4 w-12 h-12 border-r-2 border-t-2 border-[#8b6f5c] opacity-50" />
          <div className="absolute bottom-4 left-4 w-12 h-12 border-l-2 border-b-2 border-[#8b6f5c] opacity-50" />
          <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-[#8b6f5c] opacity-50" />

          {/* Content */}
          <div className="text-center space-y-8">
            {/* Heart Icon */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="text-6xl">❤️</div>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="font-['Playfair_Display'] text-5xl md:text-7xl text-[#f0d5c9] tracking-wide"
            >
              Our Story
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="font-['Cormorant_Garamond'] text-xl md:text-2xl text-[#e8dfd4] italic"
            >
              A collection of our most beautiful memories
            </motion.p>

            {/* Open Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpen}
              className="mt-8 px-8 py-4 bg-[#f0d5c9] text-[#4a3f35] rounded-full font-['Inter'] font-medium text-lg shadow-lg hover:bg-[#e8c5b9] transition-colors flex items-center gap-2 mx-auto"
            >
              <BookOpen className="w-5 h-5" />
              Open the Book
            </motion.button>
          </div>
        </div>

        {/* Spine shadow effect */}
        <div className="absolute left-0 top-0 bottom-0 w-2 bg-black/30 rounded-l-lg" />
      </motion.div>
    </motion.div>
  );
}
