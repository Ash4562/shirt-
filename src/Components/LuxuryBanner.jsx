import React, { useState, useEffect } from "react";
import ShirtImage from "/20.png";

const carouselItems = [
  { title: "Luxury in Every Thread", subTitle: "" },
  { title: "Redefining Everyday Luxury", subTitle: "" },
  { title: "Clean Sharp Luxivo", subTitle: "" },
  { title: "Own your Vibe.", subTitle: "" },
 { title: (
      <>
        Made to Move<br />Born to Stand Out.
      </>
    ),
    subTitle: ""
  },
  { title: "Street Luxe Real You.", subTitle: "" },
];

const LuxuryCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === carouselItems.length - 1 ? 0 : prev + 1
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-center items-center -mt-20 md:mt-0">
      <div
        className="relative bg-black text-white rounded-2xl overflow-hidden
        w-[85vw] sm:w-[450px] md:w-[1200px] 
        h-[180px] sm:h-[280px] md:h-[380px]
        flex justify-center items-center"
      >
        <img
          src={ShirtImage}
          alt="Shirt Left"
          className="absolute left-2 -mt-20 transform -translate-y-1/2 w-28 object-contain"
        />
        <img
          src={ShirtImage}
          alt="Shirt Right"
          className="absolute right-2 -mb-32 transform translate-y-1/2 w-28 object-contain"
        />

        <div className="text-center px-4">
          <h2 className="text-2xl sm:text-4xl md:text-6xl font-tanpearl 
            leading-snug sm:leading-snug md:leading-snug
            break-words whitespace-normal">
            {carouselItems[currentIndex].title}
          </h2>
          {carouselItems[currentIndex].subTitle && (
            <p className="mt-2 sm:mt-4 text-lg sm:text-xl tracking-wide leading-relaxed">
              {carouselItems[currentIndex].subTitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LuxuryCarousel;
