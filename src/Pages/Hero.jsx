import React from "react";
import shirtbg from "/Shirtbg.svg"; 
import responsiveBg from "/responsive.png"; 
import Navbar from "../Components/Navbar";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <>
      {/* Navbar */}
      <div className="relative z-50">
        <Navbar />
      </div>

      {/* Hero Section */}
      <section
        className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat px-4 -mt-16"
        style={{
          backgroundImage: `url(${shirtbg})`,
        }}
      >
       
        <div
          className="absolute inset-0 bg-cover bg-center lg:hidden h-full"
          style={{ backgroundImage: `url(${responsiveBg})` }}
        ></div>

        <div className="relative z-20 flex flex-col lg:flex-row items-center justify-between min-h-[90vh] px-4 lg:px-24 py-10">
          
          {/* Left Star (Hidden) */}
          <div className="hidden lg:block"></div>

          
          <div className="relative flex flex-col items-center lg:items-start mt-10 lg:ml-48"> 
            <h2 className="text-2xl sm:text-xl text-white font-semibold font-tanpearlv  mt-24  text-center md:hidden">
              T-Shirts That<br />Speak Your Style
            </h2>
          
            <div className="h-[320px] sm:h-[400px] lg:h-[550px] w-full sm:w-80 lg:w-auto object-contain z-0 mt-32 sm:ml-0 md:ml-24 bg-transparent" />

            {/* Desktop Button (Hidden on mobile) */}
            <Link to="/product">
              <button className="hidden lg:block md:mt-4 mt-28 md:mb-12 bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition lg:absolute lg:-ml-[450px] lg:bottom-48">
                Shop Now
              </button> 
            </Link>
          </div>

          {/* Right Text Block */}
          <div className="text-center lg:text-right space-y-4 max-w-[350px] lg:mt-96 px-2 sm:px-0 md:mt-20 -mb-8 sm:mt-32">
           <h2 className="hidden lg:block text-lg sm:text-xl text-white font-semibold font-tanpearlv">
  T-Shirts That<br />Speak Your Style
</h2>

            <p className="text-sm sm:text-base text-[#1E1E1E] font-albertsans whitespace-normal sm:whitespace-pre-line">
              Shop stylish, breathable tees for<br />
              men & women perfect for every<br />
              day, every vibe.
            </p>  

            {/* Mobile Button */}
            <Link to="/product">
              <button className="mt-4 md:mt-8  bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition lg:hidden">
                Shop Now
              </button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
