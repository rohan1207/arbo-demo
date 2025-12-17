import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const words = ["Nature Immersed", "Tree House", "Luxury Escape", "Valley Views", "Forest Retreat"];

const Ribbon = () => {
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsSmallScreen(window.innerWidth < 640);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const marqueeVariants = {
    animate: {
      x: [0, "-50%"],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: isSmallScreen ? 20 : 30,
          ease: "linear",
        },
      },
    },
  };

  const Word = ({ children, isOutlined }) => (
    <span
      className={`text-4xl sm:text-5xl lg:text-7xl font-playfair font-light uppercase whitespace-nowrap mx-6 sm:mx-8 lg:mx-12 ${
        isOutlined ? "text-transparent" : "text-[#1a1a1a]"
      }`}
      style={
        isOutlined
          ? { 
              WebkitTextStroke: isSmallScreen ? "1px #A0826D" : "1.5px #A0826D",
              letterSpacing: "0.05em"
            }
          : {
              letterSpacing: "0.05em"
            }
      }
    >
      {children}
    </span>
  );

  return (
    <section className="py-10 sm:py-12 lg:py-16 bg-[#FAF9F6] overflow-hidden border-y border-[#A0826D]/10">
      <motion.div className="flex" variants={marqueeVariants} animate="animate">
        <div className="flex">
          {[...words, ...words].map((word, index) => (
            <React.Fragment key={index}>
              <Word isOutlined={index % 2 !== 0}>{word}</Word>
            </React.Fragment>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Ribbon;
