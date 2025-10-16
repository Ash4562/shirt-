import React from "react";
import { motion } from "framer-motion";
import tshirtImage from "/Frame.png"; 
import { useNavigate } from "react-router-dom";

const WhoWeAre = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-32 py-10 w-full px-4 overflow-hidden">
      {/* Whole section fade and slide up */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-36"
      >
        {/* Left Image Slide from Left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.4 }}
          className="w-full flex justify-center"
        >
          <img
            src={tshirtImage}
            alt="Model wearing t-shirt"
            className="rounded-xl object-cover md:h-[600px] md:w-[600px] max-w-full"
          />
        </motion.div>

        {/* Right Text Slide from Right */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.4 }}
          className="w-full md:-ml-20 text-center md:text-left"
        >
          <h2 className="text-3xl md:text-4xl font-tanpearl mb-6">Who We Are</h2>
          <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-4 font-sans">
            Welcome to Luxivo, where comfort meets confidence and style speaks louder than words.
            We’re more than just a t-shirt brand – we’re a movement toward effortless fashion
            that fits every body, mood, and moment.
          </p>
          <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6 font-sans">
            Founded with the belief that simplicity is powerful, our mission is to provide
            high-quality, affordable t-shirts that blend minimal design with bold self-expression.
            Whether you’re dressing up, chilling out, or standing out – we’ve got a tee for that.
          </p>
          <button
            onClick={() => navigate("/product")}  
            className="bg-[#1E1E1E] text-white px-9 py-3 rounded-full hover:bg-gray-800 transition duration-300"
          >
            Shop Now
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default WhoWeAre;
