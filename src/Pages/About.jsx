import React from "react";
import jacket from "/jacket.png";
import clothes from "/Cloths.png";
import Navbar from "../Components/Navbar";
import WhoWeAre from "./WhoweAre";
import Features from "./AboutFeatures";
import GetInspired from "./AboutGetInspired";

const About = () => {
  return (
    <div className="">
      <Navbar />

      {/* About Section */}
      <div className="bg-[#f5f5f5] md:mx-4 rounded-xl  md:mt-4 ">
        <div className="px-4 md:px-10 py-16 md:py-20">
          <section className="grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] md:gap-20 gap-10 items-center text-center mt-5">
            
            {/* Left Image */}
            <div className="flex justify-center md:mb-0">
              <img
                src={jacket}
                alt="jacket"
                className="w-[220px] md:w-auto object-cover  md:mr-6"
              />
            </div>

            {/* Center Text */}
            <div className="px-2 md:px-4">
              <h1 className="text-lg sm:text-xl md:text-2xl lg:text-2xl leading-snug font-tanpearl mt-2 md:mt-24">
                More Than Just T-Shirts Lifestyle You Can Wear
              </h1>
              <hr className="w-36 md:w-52 mx-auto my-4 border-black" />
              <p className="text-[#5B5B5B] text-sm sm:text-base font-sans leading-relaxed">
                At Luxivo Camiseta, we create everyday essentials that <br className="hidden md:block" />
                blend comfort, style, and self-expression – because what <br className="hidden md:block" />
                you wear should feel as good as it looks.
              </p>
            </div>

            {/* Right Image */}
            <div className="flex justify-center md:-mb-28">
              <img
                src={clothes}
                alt="clothes"
                className="w-[200px] md:max-h-60 object-cover  md:ml-16"
              />
            </div>
          </section>
        </div>
      </div>

      {/* Who We Are Section */}
      <div className="px-4 md:px-20 -mt-36 md:-mt-16">
        <WhoWeAre />
      </div>

      <div className="px-4 md:px-14">
        <Features />
      </div>

      <div className="px-4 md:px-20 -mt-36 ">
        <GetInspired />
      </div>
    </div>
  );
};

export default About;
