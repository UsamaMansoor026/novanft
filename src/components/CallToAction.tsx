import React from "react";
import { Link } from "react-router-dom";

const CallToAction: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary-start to-primary-end text-white">
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <h2 className="text-4xl font-bold mb-6">
          Join the Future of Digital Collectibles
        </h2>
        <p className="text-lg text-gray-200 mb-8">
          Start exploring, buying, and selling NFTs today with a community that
          values creativity and innovation.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link
            to="/explore"
            className="bg-white text-primary-start font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-300 hover:shadow-md hover:shadow-primary-start"
          >
            Explore Now
          </Link>
          <Link
            to="/signup"
            className="bg-primary-end font-semibold px-6 py-3 rounded-lg hover:bg-primary-dark/80 transition-colors duration-300 hover:shadow-md hover:shadow-primary-end"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
