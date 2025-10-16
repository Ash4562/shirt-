import React, { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import shirtImg from "/offer.png";
import tagImg from "/tag.png";

const offers = [
  {
    title: "First Order Discount",
    subtitle: "Get ₹100 OFF Your First Order!",
    bgColor: "bg-gray-50",
    img: shirtImg,
    labelColor: "text-gray-500",
  },
  {
    title: "Weekly Deals",
    subtitle: "Weekly Deals You Can’t Miss! 30% OFF",
    bgColor: "bg-[#FBBC05]",
    img: tagImg,
    labelColor: "text-gray-500",
  },
  {
    title: (
      <>
        Use Code <span className="text-black">GREATDEALS</span>
      </>
    ),
    subtitle: "Get 30% OFF By Using Code",
    bgColor: "bg-[#4285F4]",
    img: tagImg,
    labelColor: "text-gray-500",
  },
  {
    title: (
      <>
        Use Code <span className="text-[#000000]">GREATDEALS</span>
      </>
    ),
    subtitle: "Save Big Every Week – Flat 30% OFF!",
    bgColor: "bg-[#E0E4E7]",
    img: tagImg,
    labelColor: "text-gray-500",
  },
];

const ExclusiveOffers = () => {
  const controls = useAnimation();
  const [position, setPosition] = useState(0);
  const [cardWidth, setCardWidth] = useState(520);
  const [visibleCards, setVisibleCards] = useState(2);

  useEffect(() => {
    const handleResize = () => {
      const screenWidth = window.innerWidth;

     if (screenWidth < 640) {
  // Mobile
  setCardWidth(screenWidth - 48);
  setVisibleCards(1);
} else if (screenWidth < 900) {
  // NestHub & Small tablets
  setCardWidth(screenWidth - 64); // better spacing
  setVisibleCards(1);
} else if (screenWidth < 1200) {
  // Medium desktops/laptops
  setCardWidth(420);
  setVisibleCards(2);
} else {
  // Large screens
  setCardWidth(520);
  setVisibleCards(2);
}

    };

    handleResize(); // run on load
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const totalCards = offers.length;
    const maxSlides = totalCards - visibleCards;
    const scrollAmount = cardWidth + 24; // 24px gap

    const interval = setInterval(() => {
      setPosition((prev) => {
        const nextPosition = prev - scrollAmount;

        if (Math.abs(nextPosition) > maxSlides * scrollAmount) {
          controls.start({ x: 0, transition: { duration: 0.5 } });
          return 0;
        } else {
          controls.start({ x: nextPosition, transition: { duration: 1 } });
          return nextPosition;
        }
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [controls, cardWidth, visibleCards]);

  return (
    <div className="px-6 md:px-16 lg:px-24 py-16 font-sans overflow-hidden">
      {/* Heading */}
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-tanpearl text-gray-900">
          Exclusive Offers Just For You
        </h2>
        <p className="text-sm md:text-base text-gray-500 mt-5">
          From First-Time Discounts To Limited-Time Weekly Deals <br className="hidden sm:block" />
          – Grab The Best Value While It Lasts.
        </p>
      </div>

      {/* Carousel */}
      <div className="overflow-hidden">
        <motion.div animate={controls} className="flex gap-6 no-scrollbar">
          {offers.map((offer, index) => (
            <div
              key={index}
              className={`relative flex-shrink-0 rounded-lg p-6 sm:p-8 shadow-md flex flex-col justify-between ${offer.bgColor}`}
              style={{ width: `${cardWidth}px`, height: "auto", minHeight: 260 }}
            >
              <div className="relative z-10 max-w-[90%]">
                <p className={`text-xl md:text-2xl ${offer.labelColor}`}>{offer.title}</p>
                <h3 className="text-2xl md:text-3xl font-semibold mt-2 leading-snug">
                  {offer.subtitle}
                </h3>
                <button className="mt-4 md:mt-6 bg-black text-white text-sm md:text-base px-5 md:px-6 py-2 rounded-xl hover:bg-gray-800">
                  Shop Now
                </button>
              </div>
              <img
                src={offer.img}
                alt="offer"
                className="absolute w-[150px] md:w-[200px] lg:w-[250px] right-4 md:right-8 bottom-0 object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default ExclusiveOffers;
