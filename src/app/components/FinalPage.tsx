import { motion } from "motion/react";
import { Heart } from "lucide-react";

export function FinalPage() {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl w-full text-center"
      >
        {/* Animated Hearts */}
        <div className="relative mb-8">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute left-1/2 top-0"
              initial={{ opacity: 0, y: 0 }}
              animate={{
                opacity: [0, 1, 0],
                y: -100,
                x: (i - 2) * 30,
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeOut",
              }}
            >
              <Heart className="w-6 h-6 text-[#f0d5c9] fill-[#f0d5c9]" />
            </motion.div>
          ))}
        </div>

        {/* Main Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-8"
        >
          {/* Decorative Line */}
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#8b6f5c]" />
            <Heart className="w-8 h-8 text-[#8b6f5c] fill-[#8b6f5c]" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#8b6f5c]" />
          </div>

          {/* Message */}
          <h1 className="font-['Playfair_Display'] text-4xl md:text-6xl text-[#4a3f35] leading-relaxed">
            This is only the beginning
            <br />
            of{" "}
            <span className="text-[#8b6f5c] inline-block">
              <motion.span
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                Our Story
              </motion.span>
            </span>
          </h1>

          {/* Heart Icon */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-6xl"
          >
            ❤️
          </motion.div>

          {/* Signature */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="pt-8"
          >
            <p className="font-['Cormorant_Garamond'] text-3xl md:text-4xl text-[#4a3f35] italic">
              With love, always.
            </p>
            
            {/* Decorative underline */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "200px" }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="h-px bg-[#8b6f5c] mx-auto mt-4"
            />
          </motion.div>

          {/* Small hearts pattern */}
          <div className="flex justify-center gap-4 pt-8">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5 + i * 0.1 }}
              >
                <Heart className="w-4 h-4 text-[#f0d5c9] fill-[#f0d5c9]" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
