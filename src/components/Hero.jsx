"use client";
import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { styles } from "../styles";
import { profiledoodle } from "../assets";

export function RotateWords({
  text = "",
  words = [
    "Graphic Designer",
    "Video Editor",
    "Animator",
    "Product Designer",
    "UI/UX",
  ],
}) {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <div className="-mt-60 text-xl text-center sm:text-4xl font-bold tracking-tighter md:text-6xl md:leading-[4rem] w-40 flex items-center justify-center mx-auto gap-1.5">
      {text}{" "}
      <AnimatePresence mode="wait">
        <motion.p
          key={words[index]}
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.5 }}
        >
          {words[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

const Hero = () => {
  return (
    <section className={`relative w-full  h-screen mx-auto`}>
      <div
        className={`absolute inset-0 top-[120px]   max-w-full mx-auto ${styles.paddingX} flex flex-row items-start gap-20`}
      >
        <div className="flex flex-col  justify-center items-center mt-28 md:mt-5 lg:5">
          <div className="w-5 h-5 rounded-full bg-[#915EFF]" />
          <div className="w-3 sm:h-80 h-40 violet-gradient" />
        </div>

        <div className="mt-28  md:mt-5 lg:5">
          <h1 className={`${styles.heroHeadText} `}>
            HI, I'M <span className="text-[#915EFF]">MAINAK</span>
          </h1>

          <div className="flex flex-row -mx-9">
            <p className={`${styles.heroSubText} mt-20 text-white-100`}>
              I'M A CREATIVE EXPERT IN <br /> DESIGN,ANIMATION,VIDEO EDITING
              <br />
              AND PRODUCT DESIGN BLENDING VISUALS <br />
              WITH FUNCTION.
            </p>

            <img
              src={profiledoodle}
              alt="Mainak's cartoon face"
              className=" -mt-5 -mx-10 w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] md:w-[450px] md:h-[450px] object-contain Z"
            />
            <RotateWords
              text=""
              words={[
                "Graphic Designer",
                "UI/UX Designer",
                "Video Editor",
                "Product Designer",
                "Animator",
              ]}
            />
          </div>
        </div>
      </div>

      {/* <ComputersCanvas /> */}
      {/*      
      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div> */}
    </section>
  );
};

export default Hero;
