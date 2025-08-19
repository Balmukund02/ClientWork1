"use client";
import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { styles } from "../styles";
import { profiledoodle } from "../assets";

// Rotating words component (phrases)
export function RotateWords({
  words = ["DESIGN", "ANIMATION", "VIDEO EDITING", "PRODUCT DESIGN"],
}) {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 3000); // rotate every 3s
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <AnimatePresence mode="wait">
      <motion.h2
        key={words[index]}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="text-[#915EFF] font-bold text-2xl sm:text-4xl md:text-5xl mt-3"
      >
        {words[index]}
      </motion.h2>
    </AnimatePresence>
  );
}

const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto">
      <div
        className={`absolute inset-0 top-[120px] max-w-full mx-auto ${styles.paddingX} flex flex-col md:flex-row items-center md:items-start gap-10`}
      >
        {/* Left violet line (desktop only) */}
        <div className="hidden md:flex flex-col justify-center items-center mt-28 md:mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915EFF]" />
          <div className="w-3 sm:h-80 h-40 violet-gradient" />
        </div>

        {/* Content + image */}
        <div className="flex flex-col md:flex-row md:gap-10 items-center md:items-start">
          {/* Text */}
          <div className="mt-10 md:mt-5 text-center md:text-left">
            <h1 className={`${styles.heroHeadText}`}>
              HI, I'M <span className="text-[#915EFF]">MAINAK</span>
            </h1>

            <p className="text-white-100 font-semibold mt-6 text-lg sm:text-2xl md:text-3xl">
              I'M A CREATIVE EXPERT IN:
            </p>

            {/* Rotating phrases */}
            <RotateWords />

            <p className="text-white-100 font-semibold mt-4 text-lg sm:text-2xl md:text-3xl">
              BLENDING VISUALS WITH FUNCTION.
            </p>
          </div>

          {/* Image */}
          <img
            src={profiledoodle}
            alt="Mainak's cartoon face"
            className="mt-6 md:mt-0 w-[200px] sm:w-[300px] md:w-[400px] lg:w-[450px] object-contain z-10"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
