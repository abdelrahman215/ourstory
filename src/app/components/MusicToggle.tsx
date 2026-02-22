import { Music, VolumeX } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

export function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = () => {
    setIsPlaying(!isPlaying);
    // In a real implementation, you would play/pause actual audio here
  };

  return (
    <motion.button
      onClick={toggleMusic}
      className="fixed top-6 right-6 z-50 bg-[#8b6f5c] text-[#faf8f5] rounded-full p-3 shadow-lg hover:bg-[#6b5544] transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
    >
      {isPlaying ? (
        <Music className="w-5 h-5" />
      ) : (
        <VolumeX className="w-5 h-5" />
      )}
    </motion.button>
  );
}