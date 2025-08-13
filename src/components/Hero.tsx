import React from "react";
import { motion } from "framer-motion";

const Hero: React.FC = () => {
  return (
    <section className="mt-16 flex flex-col-reverse md:flex-row items-center justify-center gap-8 px-6 md:px-12 bg-primary/5">
      {/* Text Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1 text-center md:text-left"
      >
        <h1 className="text-4xl md:text-6xl font-Montserrat font-bold gradient-text mb-5">
          Enter the Future of Digital Assets
        </h1>
        <p className="text-lg md:text-xl text-body mb-6">
          Experience immersive NFT worlds and futuristic designs.
        </p>
        <button className="px-6 py-3 rounded-lg bg-primary-start text-white font-semibold shadow-lg cursor-pointer hover:bg-primary-end transition-all duration-300 hover:scale-105">
          Explore Now
        </button>
      </motion.div>

      {/* Image Section */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1 flex justify-center"
      >
        <img
          src="https://stability-images-upload.s3.amazonaws.com/v1_txt2img_9e4b58fc-3f6c-482b-8702-4f0a27e41f36.png"
          alt="Hero"
          className="rounded-lg max-w-xs md:max-w-md lg:max-w-lg w-full object-contain"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
