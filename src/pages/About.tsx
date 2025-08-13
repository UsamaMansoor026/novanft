import React from "react";

const About: React.FC = () => {
  return (
    <section className="bg-dark-bg text-body min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            About <span className="text-primary-start">NovaNFT</span>
          </h1>
          <p className="mt-4 text-lg sm:text-xl max-w-2xl mx-auto">
            Empowering artists and collectors in the digital era. NovaNFT is
            your trusted platform for discovering, buying, and selling unique
            NFTs.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid gap-10 lg:grid-cols-2 items-center">
          {/* Image */}
          <div className="w-full h-full flex justify-center">
            <img
              src="https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="NFT Art"
              className="rounded-2xl shadow-lg max-w-full h-auto"
            />
          </div>

          {/* Text */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-white">Our Mission</h2>
            <p>
              We aim to bridge the gap between creators and collectors, offering
              a seamless experience to explore the limitless potential of
              digital art. Whether you're an artist looking to showcase your
              work or a collector seeking rare finds, NovaNFT is your go-to
              destination.
            </p>

            <h2 className="text-2xl font-semibold text-white">
              Why Choose Us?
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Curated marketplace with authentic NFTs</li>
              <li>Secure transactions powered by blockchain</li>
              <li>Support for artists from around the world</li>
              <li>Seamless user experience across devices</li>
            </ul>

            <button className="bg-primary-start text-white px-6 py-3 rounded-md hover:bg-primary-dark transition-colors">
              Explore Marketplace
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
