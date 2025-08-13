import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer className="max-w-[1200px] w-full bg-dark-bg text-gray-300 py-10 border-t border-gray-700 overflow-x-hidden">
      <div className=" mx-auto px-4 sm:px-6 grid gap-6 md:grid-cols-4">
        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">NovaNFT</h3>
          <p className="text-sm text-body">
            Your gateway to the future of digital collectibles. Discover,
            collect, and sell extraordinary NFTs.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-lg font-semibold text-body mb-4">Explore</h4>
          <ul className="space-y-2 text-body">
            <li>
              <Link to="/explore" className="hover:text-primary-start">
                Marketplace
              </Link>
            </li>
            <li>
              <Link to="/creators" className="hover:text-primary-start">
                Creators
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-primary-start">
                About Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Support</h4>
          <ul className="space-y-2 text-body">
            <li>
              <Link to="/help" className="hover:text-primary-start">
                Help Center
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-primary-start">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-primary-start">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">
            Stay Updated
          </h4>
          <form className="flex flex-col">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-3 rounded-t-md text-body placeholder-gray-500 focus:outline-none w-full sm:w-auto border border-gray-500"
            />
            <button
              type="submit"
              className="bg-primary-start text-white px-4 py-3 rounded-b-md hover:bg-primary-dark transition-colors cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} NovaNFT. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
