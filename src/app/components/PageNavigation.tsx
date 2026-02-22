import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

interface PageNavigationProps {
  currentPage: number;
  totalPages: number;
  onNext: () => void;
  onPrev: () => void;
}

export function PageNavigation({
  currentPage,
  totalPages,
  onNext,
  onPrev,
}: PageNavigationProps) {
  return (
    <div className="fixed bottom-8 left-0 right-0 z-30 flex items-center justify-center gap-4">
      {/* Previous Button */}
      <motion.button
        onClick={onPrev}
        disabled={currentPage === 0}
        className="bg-white/80 backdrop-blur-sm text-[#4a3f35] rounded-full p-3 shadow-lg hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        whileHover={{ scale: currentPage === 0 ? 1 : 1.1 }}
        whileTap={{ scale: currentPage === 0 ? 1 : 0.9 }}
      >
        <ChevronLeft className="w-6 h-6" />
      </motion.button>

      {/* Page Indicator */}
      <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
        <p className="font-['Inter'] text-sm text-[#4a3f35] font-medium">
          Page {currentPage + 1} of {totalPages}
        </p>
      </div>

      {/* Next Button */}
      <motion.button
        onClick={onNext}
        disabled={currentPage === totalPages - 1}
        className="bg-white/80 backdrop-blur-sm text-[#4a3f35] rounded-full p-3 shadow-lg hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        whileHover={{ scale: currentPage === totalPages - 1 ? 1 : 1.1 }}
        whileTap={{ scale: currentPage === totalPages - 1 ? 1 : 0.9 }}
      >
        <ChevronRight className="w-6 h-6" />
      </motion.button>
    </div>
  );
}
