import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Undo2, Truck, ShieldCheck, Heart } from "lucide-react";

const featureData = [
  {
    icon: <Undo2 className="w-8 h-8 text-white" />,
    title: "Easy Returns",
    description:
      "Try us risk-free. If it doesn’t fit or feel right, simply return it within 7 days – no questions asked.",
  },
  {
    icon: <Truck className="w-8 h-8 text-white" />,
    title: "Free Shipping Over ₹499",
    description:
      "Enjoy free delivery on all orders above ₹499. Fast, safe, and reliable.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-white" />,
    title: "Safe Payments",
    description:
      "Your payment information is protected with secure encryption technology.",
  },
  {
    icon: <Heart className="w-8 h-8 text-white" />,
    title: "Customer First",
    description:
      "We prioritize your satisfaction. Support is available 24/7.",
  },
];

const Features = () => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-white  px-4 md:px-10 font-sans" ref={sectionRef}>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.9, ease: [0.68, -0.55, 0.27, 1.55] }} // bounce effect
      >
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-tanpearl text-center mb-14">
          What Sets Us Apart
        </h2>

        {/* Features Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {featureData.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-100 p-8 rounded-xl"
            >
              <div className="bg-[#1E1E1E] p-4 rounded-lg mb-5 inline-block">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-700 text-base">{feature.description}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Features;
