import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

interface PhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  photo: {
    src: string;
    caption?: string;
    date?: string;
  } | null;
}

export function PhotoModal({ isOpen, onClose, photo }: PhotoModalProps) {
  if (!photo) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-50 cursor-pointer"
          />
          
          {/* Modal Content */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-4xl w-full pointer-events-auto"
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute -top-12 right-0 text-white hover:text-[#f0d5c9] transition-colors"
              >
                <X className="w-8 h-8" />
              </button>

              {/* Photo */}
              <div className="bg-white p-6 rounded-lg shadow-2xl">
                <img
                  src={photo.src}
                  alt={photo.caption || "Photo"}
                  className="w-full h-auto max-h-[70vh] object-contain rounded"
                />
                
                {/* Caption and Date */}
                {(photo.caption || photo.date) && (
                  <div className="mt-4 text-center">
                    {photo.caption && (
                      <p className="text-[#4a3f35] font-['Inter'] text-base">
                        {photo.caption}
                      </p>
                    )}
                    {photo.date && (
                      <p className="text-[#7a6b5d] font-['Inter'] text-sm mt-1">
                        {photo.date}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
