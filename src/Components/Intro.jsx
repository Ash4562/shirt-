import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "/Logo2.png";
import Hero from "../Pages/Hero";

const Intro = ({ onFinish }) => {
  const [animateExit, setAnimateExit] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimateExit(true);
      setTimeout(onFinish, 2500);
    }, 2500);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="relative z-0">
        <Hero startAnimation={animateExit} />
      </div>

      <AnimatePresence>
        {!animateExit && (
          <motion.div
            className="fixed inset-0 flex justify-center items-center z-50 overflow-hidden"
            initial={{ y: 0, backgroundColor: "#000000" }}
            animate={{ y: 0, backgroundColor: "#000000" }}
            exit={{ y: "-150%", backgroundColor: "#ffffff" }}
            transition={{
              duration: 2.5,
              ease: "easeInOut",
            }}
          >
            <motion.img
              src={logo}
              alt="Logo"
              className="w-32 h-32 sm:w-40 sm:h-40 md:w-60 md:h-60 object-contain"
              initial={{ opacity: 0, scale: 0.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 2, scale: 0.4 }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Intro;
