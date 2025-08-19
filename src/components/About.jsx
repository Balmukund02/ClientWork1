// export default SectionWrapper(About, "about");
import React, { useRef, useEffect } from "react";
import { Tilt } from "react-tilt";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { styles } from "../styles";

import { SectionWrapper } from "../hoc";

gsap.registerPlugin(ScrollTrigger);

const useGsap = (elementRef, animation, delay = 0) => {
  useEffect(() => {
    if (elementRef.current) {
      gsap.fromTo(elementRef.current, animation.from, {
        ...animation.to,
        delay,
        scrollTrigger: {
          trigger: elementRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }
  }, [elementRef, animation, delay]);
};

const About = () => {
  const headingRef = useRef(null);
  const paragraphRef = useRef(null);
  const buttonRef = useRef(null);

  // Heading Animation
  useGsap(headingRef, {
    from: { opacity: 0, x: -50 },
    to: { opacity: 1, x: 0, duration: 1, ease: "power2.out" },
  });

  // Paragraph Animation
  useGsap(
    paragraphRef,
    {
      from: { opacity: 0, y: 50 },
      to: { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" },
    },
    0.3
  );

  // Button Animation
  useGsap(
    buttonRef,
    {
      from: { opacity: 0, scale: 0.5, y: 50 },
      to: {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.5,
        ease: "elastic.out(1, 0.3)",
      },
    },
    0.6
  );

  return (
    <>
      <div ref={headingRef}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>ABOUT ME</h2>
      </div>

      <p
        ref={paragraphRef}
        className="mt-4 text-secondary text-[24px] max-w-4xl leading-[40px]"
      >
        I'm a creative expert in design,animation,video editing,and product
        design.I create eye-catching visuals that attract attention and drive
        client engagement.My goal is to turn ideas into impactful,results-driven
        solutions.
      </p>
      <div className="mt-10 flex justify-center">
        <a
          ref={buttonRef}
          href="#contact"
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-6 rounded-full hover:shadow-lg hover:shadow-purple-500/50 transition duration-100"
        >
          CONTACT ME
        </a>
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
