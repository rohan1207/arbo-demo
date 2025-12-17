import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone } from "lucide-react";

const PremiumAbout = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Center-focused parallax - images align perfectly when section is centered
  // Then diverge smoothly as you scroll away
  const topImageY = useTransform(
    scrollYProgress, 
    [0, 0.35, 0.5, 0.65, 1], 
    [80, 20, 0, -20, -80]
  );
  
  const bottomImageY = useTransform(
    scrollYProgress, 
    [0, 0.35, 0.5, 0.65, 1], 
    [-60, -15, 0, 15, 60]
  );
  
  // Subtle text fade optimized for center view
  const textOpacity = useTransform(
    scrollYProgress, 
    [0, 0.3, 0.5, 0.7, 1], 
    [0.5, 1, 1, 1, 0.7]
  );
  
  const textY = useTransform(
    scrollYProgress, 
    [0, 0.3, 0.5, 0.7, 1], 
    [40, 10, 0, -5, -30]
  );

  // Enhanced scale for depth
  const topImageScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.98, 1, 1.02]
  );
  
  const bottomImageScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1.02, 1, 0.98]
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen bg-[#FAF9F6] overflow-hidden py-20 lg:py-32"
    >
      <div className="container mx-auto px-6 lg:px-12 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 xl:gap-24 items-center">
          
          {/* Left Column - Text Content */}
          <motion.div
            className="space-y-6 lg:space-y-8 z-10"
            style={{ opacity: textOpacity, y: textY }}
          >
            {/* Label */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-light text-sm tracking-[0.3em] uppercase text-[#6B6B6B]"
            >
              Accommodations
            </motion.p>

            {/* Main Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl font-playfair font-normal text-[#1a1a1a] leading-tight"
              style={{ letterSpacing: "0.02em" }}
            >
              Find yourself here
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-[#6B6B6B] text-base leading-relaxed mb-8 max-w-xl font-light"
            > Our elevated structures bring you to the treetops of the valley, offering an unparalleled experience akin to the best tree house in Lonavala. With the lush green rainforest as your backdrop, the view is truly mesmerizing and calming.
            </motion.p>

            {/* CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 pt-4"
            >
              {/* Button */}
              <motion.button
                className="group relative px-8 py-4 bg-[#1a1a1a] text-white font-light text-xs tracking-[0.2em] uppercase overflow-hidden rounded-full"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="relative z-10">view all accommodations</span>
                <motion.div
                  className="absolute inset-0 bg-[#2a2a2a]"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </motion.button>

              {/* Phone */}
              <div className="flex items-center gap-4 group cursor-pointer">
                <motion.div
                  className="w-12 h-12 bg-[#A0826D]/10 rounded-full flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 15 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Phone className="w-5 h-5 text-[#A0826D]" strokeWidth={1.5} />
                </motion.div>
                <span className="text-[#1a1a1a] font-light text-base leading-tight">
                  Book Your<br />
                  <span className="text-[#A0826D]">Stay Today</span>
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Overlapping Images */}
          <div className="relative h-[550px] lg:h-[650px] xl:h-[700px]">
            
            {/* Top Image - Coconuts/Tropical with "1995" */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-0 right-0 w-[75%] h-[52%] overflow-hidden shadow-2xl"
              style={{ 
                y: topImageY,
                scale: topImageScale,
                willChange: 'transform'
              }}
            >
              {/* 1995 Overlay */}
              <div className="absolute top-8 left-8 z-20">
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="font-light text-sm tracking-[0.3em] uppercase text-white/90 mb-1"
                  style={{ textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}
                >
                  BY NATURE
                </motion.p>
                <motion.h3
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="text-3xl lg:text-4xl xl:text-5xl font-playfair font-normal text-white leading-tight"
                  style={{ 
                    letterSpacing: "0.02em",
                    textShadow: "0 4px 20px rgba(0,0,0,0.5)"
                  }}
                >
                  The Tree-House Resort
                </motion.h3>
              </div>

              <motion.img
                src="https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:good,w_1200,f_auto/Arboreal/accommodation/ac2"
                alt="Tropical coconuts"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-transparent" />
            </motion.div>

            {/* Bottom Image - Resort/Person */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-0 left-0 w-[70%] h-[52%] overflow-hidden shadow-2xl"
              style={{ 
                y: bottomImageY,
                scale: bottomImageScale,
                willChange: 'transform'
              }}
            >
              <motion.img
                src="https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:good,w_1200,f_auto/Arboreal/accommodation/ac"
                alt="Luxury resort experience"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
            </motion.div>

          </div>
        </div>
      </div>

      {/* Subtle decorative lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#A0826D]/15 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#A0826D]/15 to-transparent" />
    </section>
  );
};

export default PremiumAbout;