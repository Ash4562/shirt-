import React from "react";
import Navbar from "../Components/Navbar";
import tshirtImage from "/Tshirtrow.png";
import ProductPage from "./ProductPage";

const Product = () => {
  return (
    <div className="min-h-screen bg-[#f7f7f7] mx-4 md:mx-8 lg:mx-9  rounded-xl">
      {/* Navbar */}
      <Navbar />

      {/* Horizontal Layout Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 items-center px-4 md:px-10 lg:px-20 pt-20 gap-10 h-[500px] ">
        {/* Text Content on Left */}
        <div className="max-w-xl text-center lg:text-left">
          <h1 className="text-2xl sm:text-3xl md:text-3xl font-medium mb-4 md:mb-6 font-tanpearl leading-snug">
            Your Perfect Tee, Made for <br className="hidden md:block" />
            <span className="block mt-2 md:mt-3">Every Mood</span>
          </h1>

          <hr className="h-[2px] md:h-[3px] bg-black mx-auto lg:mx-0 mt-3 w-52 md:w-72" />

          <p className="text-gray-600 text-sm sm:text-base mt-4 leading-relaxed">
            Explore premium-quality t-shirts designed with comfort, <br className="hidden md:block" />
            style, and everyday wear in mind. <br className="hidden md:block" />
            Available in multiple sizes, fits, and colors.
          </p>
        </div>

        {/* Image on Right */}
      <div className="relative hidden lg:flex flex-col justify-end">
  <img
    src={tshirtImage}
    alt="Colorful T-shirts"
    className="w-[90%] sm:w-[80%] max-w-md md:max-w-lg lg:max-w-2xl object-contain"
  />
</div>


      </section>

      {/* Product Page Section */}
      <ProductPage />
    </div>
  );
};

export default Product;
