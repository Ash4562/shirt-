import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";

const Categories = () => {
  const scrollContainerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ["start center", "end center"],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      setProgress(v);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Carousel
  const bannerImages = ["/image 1.jpg", "/image 2.jpg", "/image 3.jpg"];
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === bannerImages.length - 1 ? 0 : prev + 1
    );
  };

  // Auto-slide every 4s
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const images = [
    {
      type: "image",
      src: "/Rectangle 95.svg",
      alt: "Image 1",
      customStyles:
        "w-[85vw] sm:w-[450px] md:w-[650px] h-[180px] sm:h-[280px] md:h-[380px]",
      zIndex: 10,
    },
    {
      type: "image",
      src: "/Rectangle 96.svg",
      alt: "Image 2",
      customStyles:
        "w-[85vw] sm:w-[550px] md:w-[750px] h-[180px] sm:h-[280px] md:h-[380px]",
      zIndex: 20,
    },
    {
      type: "video",
      src: "/SHirt.mp4",
      alt: "Video 1",
      customStyles:
        "w-[85vw] sm:w-[650px] md:w-[850px] h-[180px] sm:h-[280px] md:h-[380px]",
      zIndex: 30,
    },
  ];

  return ( 
 
   <section className="px-2 sm:px-4 md:px-8 lg:px-16 bg-white font-sans overflow-hidden  pt- ">
      {/* Top banner with Carousel */}
      <div className="relative flex justify-center items-center mb-8 sm:mb-12 w-full max-w-7xl mx-auto overflow-hidden rounded-2xl shadow-lg">
        {/* Slide Wrapper */}
        <motion.div
          className="flex w-full h-[250px] sm:h-[350px] md:h-[400px]"
          animate={{ x: `-${currentIndex * 100}%` }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {bannerImages.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`banner-${idx}`}
              className="w-full h-full object-cover flex-shrink-0"
            />
          ))}
        </motion.div>

        {/* Dots */}
        <div className="absolute bottom-3 sm:bottom-4 flex space-x-2 z-20">
          {bannerImages.map((_, idx) => (
            <div
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full cursor-pointer ${
                idx === currentIndex ? "bg-white" : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Scroll-triggered stacking */}
      <div className="relative w-full h-[100vh]" ref={scrollContainerRef}>
        <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-start pt-12 sm:pt-20">
          {/* Title */}
          <h2
            className="py-4 text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-tanpearl
            bg-gradient-to-b from-[#1E1E1E] to-[#848484]
            bg-clip-text text-transparent leading-tight text-center px-2 sm:px-4"
          >
            UNISEX TSHIRTS
          </h2>

          {/* Cards */}
          <div
            className="relative mb-28 sm:mb-36 md:mb-44"
            style={{ height: "400px" }}
          >
            {images.map((media, index) => {
              const start = 0.2 * index;
              const end = 0.2 * (index + 1);
              const clampedProgress = Math.min(
                Math.max((progress - start) / (end - start), 0),
                1
              );
              const yOffset = 500 - clampedProgress * (500 - index * 80);
              const scale = 0.95 + clampedProgress * 0.05;

              return (
                <motion.div
                  key={index}
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    translateX: "-50%",
                    translateY: "-50%",
                    zIndex: media.zIndex,
                  }}
                  animate={{ y: yOffset, scale }}
                  transition={{ type: "tween", ease: "linear", duration: 0.1 }}
                  className={`${media.customStyles} rounded-2xl sm:rounded-3xl overflow-hidden`}
                >
                  {media.type === "video" ? (
                    <video
                      src={media.src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={media.src}
                      alt={media.alt}
                      className="w-full h-full object-cover"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div className="h-[100px] sm:h-[150px] md:h-[200px]"></div>

      {/* Explore Section */}
      <div className="px-4 sm:px-8 md:px-12 mx-auto max-w-7xl ">
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 -mt-80 md:mt-0">
  {/* Left */}
  <div className="md:w-1/2 text-center md:text-left">
    <h3 className="text-lg sm:text-xl font-sans mb-3">
      Unisex T-Shirts for Every Body
    </h3>
    <div className="border-b border-gray-800 mb-4 w-40 sm:w-56 md:w-64 mx-auto md:mx-0"></div>
    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
      One style. Fits all. Our unisex collection is designed to{" "}
      <br className="hidden sm:block" />
      look great on everyone – no labels, just pure comfort{" "}
      <br className="hidden sm:block" />
      and timeless design.
    </p>
  </div>

  {/* Stats */}
  <div className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-8 text-center md:text-left md:w-1/2">
    <div>
      <p className="text-base sm:text-lg md:text-xl font-sans">2000+</p>
      <p className="text-gray-500 text-xs sm:text-sm">Products</p>
    </div>
    <div>
      <p className="text-base sm:text-lg md:text-xl font-sans">80%</p>
      <p className="text-gray-500 text-xs sm:text-sm">
        Customer <br /> Satisfaction
      </p>
    </div>
    <div>
      <p className="text-base sm:text-lg md:text-xl font-sans">Weekly</p>
      <p className="text-gray-500 text-xs sm:text-sm">
        New Added <br /> Products
      </p>
    </div>
  </div>
</div>

      </div>
    </section>
  );
};

export default Categories;
