import React from "react";
import CreatorCard from "./CreatorCard";
import type { Creator } from "../interfaces/interface";
import creator1 from "../assets/creator1.png";
import creator2 from "../assets/creator2.png";
import creator3 from "../assets/creator3.png";
import creator4 from "../assets/creator4.png";
import creator5 from "../assets/creator5.png";
import creator6 from "../assets/creator6.png";

const creators: Creator[] = [
  {
    id: 1,
    name: "CryptoPixel",
    avatar: creator1,
    earningsEth: 12.5,
  },
  {
    id: 2,
    name: "MetaVision",
    avatar: creator2,
    earningsEth: 9.8,
  },
  {
    id: 3,
    name: "DreamChain",
    avatar: creator3,
    earningsEth: 8.2,
  },
  {
    id: 4,
    name: "NeonBlock",
    avatar: creator4,
    earningsEth: 7.4,
  },
  {
    id: 5,
    name: "PixelMint",
    avatar: creator5,
    earningsEth: 6.1,
  },
  {
    id: 6,
    name: "ChainQueen",
    avatar: creator6,
    earningsEth: 5.7,
  },
];

const TopCreators: React.FC = () => {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-text mb-4">
          Top Creators
        </h2>
        <p className="text-secondary-text max-w-2xl mx-auto">
          Discover the most talented NFT creators making waves in the digital
          art world.
        </p>
      </div>

      <div className="grid gap-6 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {creators.map((creator) => (
          <CreatorCard key={creator.id} creator={creator} />
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <button className="bg-primary-start text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-end transition-colors cursor-pointer">
          View All Creators
        </button>
      </div>
    </section>
  );
};

export default TopCreators;
