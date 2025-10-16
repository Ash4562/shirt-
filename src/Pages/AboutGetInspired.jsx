import React, { useRef, useEffect } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import tshirtImage from "/image.png"; // Ensure correct path

const GetInspired = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { threshold: 0.3 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start({ scale: 1.0, opacity: 1, transition: { duration: 1.5, ease: "easeOut" } });
    } else {
      controls.start({ scale: 0.2, opacity: 0 });
    }
  }, [isInView, controls]);

  return (
    <section className="pt-28 relative">
      {/* Text Content */}
      <div className="px-8 md:px-16 lg:px-24 py-16 md:-ml-20">
        <div className="mb-6">
          <h2 className="text-[32px] md:text-[36px] font-tanpearl tracking-tight mb-2">
            Get Inspired
          </h2>
          <div className="w-32 h-[1.5px] bg-gray-600"></div>
        </div>

        <p className="text-gray-600 md:text-lg leading-relaxed font-sans max-w-2xl">
          From bold graphics to everyday basics, these top-rated styles are flying
          off the shelves. Discover our most-loved t-shirts worn by the community –
          and find your next favorite piece. Handpicked to inspire your wardrobe.
        </p>
      </div>

      {/* Image with Zoom Animation */}
      <div className="relative flex justify-center">
        {/* Headline Overlay - stays fixed */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          <h3 className="text-white text-sm sm:text-lg md:text-5xl font-sans text-center px-4 mt-96">
            EXPLORE WHAT’S TRENDING IN TEES
          </h3>
        </div>

        {/* Animated Image */}
        <motion.div
          ref={ref}
          initial={{ scale: 0.2, opacity: 0 }}
          animate={controls}
          className="w-[300px] md:w-[500px] lg:w-full"
        >
          <img
            src={tshirtImage}
            alt="T-Shirts"
            className="h-[500px] md:h-[600px] object-cover rounded-xl mb-10 w-full"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default GetInspired;
