import React, { useState, useEffect } from "react";
import { FaQuoteLeft } from "react-icons/fa";
import { TbArrowLeftDashed, TbArrowRightDashed } from "react-icons/tb";
import user1 from "/user.png";
import user2 from "/user.png";
import user3 from "/user.png";
import { FaArrowLeft } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "DEVIN BARTOLETTI",
    text: "The quality is amazing! I ordered an oversized graphic tee and it fits perfectly. The fabric feels super soft, and the print hasn’t faded even after multiple washes. Will definitely order again!",
    img: user1,
  },
  {
    id: 2,
    name: "DEVIN BARTOLETTI",
    text: "The quality is amazing! I ordered an oversized graphic tee and it fits perfectly. The fabric feels super soft, and the print hasn’t faded even after multiple washes. Will definitely order again!",
    img: user2,
  },
  {
    id: 3,
    name: "Allen",
    text: "The quality is amazing! I ordered an oversized graphic tee and it fits perfectly. The fabric feels super soft, and the print hasn’t faded even after multiple washes. Will definitely order again!",
    img: user3,
  },
];

const TestimonialSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(1); // start from middle

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const getTestimonial = (offset) => {
    const index =
      (currentIndex + offset + testimonials.length) % testimonials.length;
    return testimonials[index];
  };

  const [cardsToShow, setCardsToShow] = useState(3);

  useEffect(() => {
    const updateCards = () => {
      const width = window.innerWidth;

      if (width < 640) setCardsToShow(1); // Mobile
      else if (width < 1024) setCardsToShow(2); // Tablets or narrow screens
      else setCardsToShow(3); // Nest Hub and above
    };

    updateCards();
    window.addEventListener("resize", updateCards);
    return () => window.removeEventListener("resize", updateCards);
  }, []);

  return (
    <div className="py-12 pt-20 font-sans bg-white relative overflow-hidden">
      
      {/* ===== Heading Section (Fixed) ===== */}
      <div className="text-center relative z-10 mb-28">
        <h3 className="text-xl font-semibold -mt-10">
          Loved By Thousands Across India
        </h3>
        <p className="text-gray-500 text-sm mt-2">
          Hear What Our Happy Customers Have To Say About Their Shopping
          Experience
          <br />
          And Our Premium Quality Tees.
        </p>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-24 top-1/2 transform -translate-y-1/2 text-4xl text-black z-20 bg-[#D9D9D9] rounded-full p-2"
      >
        <FaArrowLeft className="text-xs" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-24 top-1/2 transform -translate-y-1/2 text-4xl text-black z-20 bg-[#D9D9D9] rounded-full p-2"
      >
        <FaArrowRight className="text-xs" />
      </button>

      {/* ===== Desktop View (3 Cards) ===== */}
      {cardsToShow > 1 && (
        <div className="hidden md:flex justify-center items-center gap-16 transition-all duration-500">
          {Array.from({ length: cardsToShow }, (_, offset) => {
            const t = getTestimonial(offset - Math.floor(cardsToShow / 2));
            const isCenter = offset === Math.floor(cardsToShow / 2);

            return (
              <div
                key={t.id}
                className={`relative bg-black text-white rounded-lg py-8 px-6 text-center 
                w-[220px] md:w-[240px] lg:w-[200px] xl:w-[280px] 2xl:w-[280px]
                h-[320px] transition-transform duration-500 ease-in-out 
                ${
                  isCenter
                    ? "scale-125 z-10 w-[250px] md:w-[280px] lg:w-[300px] xl:w-[320px]"
                    : "scale-100 opacity-100"
                }
              `}
              >
                <div className="absolute -top-9 left-1/2 transform -translate-x-1/2 z-10">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-16 h-16 rounded-full border-4 border-white shadow-md"
                  />
                </div>

                <div className="mt-10">
                  <FaQuoteLeft className="text-gray-400 text-2xl mx-auto mb-3" />
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {t.text}
                </p>
                <div className="border-t border-gray-500 w-16 mx-auto my-3"></div>
                <p className="font-bold text-white text-sm tracking-wide">
                  {t.name}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* ===== Mobile View (1 Card) ===== */}
      <div className="flex md:hidden justify-center items-center transition-all duration-500">
        <div
          key={testimonials[currentIndex].id}
          className="relative bg-black text-white rounded-lg py-8 px-6 text-center 
          w-[90%] max-w-sm h-[320px] transition-transform duration-500 ease-in-out"
        >
          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 z-10">
            <img
              src={testimonials[currentIndex].img}
              alt={testimonials[currentIndex].name}
              className="w-16 h-16 rounded-full border-4 border-white shadow-md"
            />
          </div>

          <div className="mt-10">
            <FaQuoteLeft className="text-gray-400 text-2xl mx-auto mb-3" />
          </div>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">
            {testimonials[currentIndex].text}
          </p>
          <div className="border-t border-gray-500 w-16 mx-auto my-3"></div>
          <p className="font-bold text-white text-sm tracking-wide">
            {testimonials[currentIndex].name}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSlider;
