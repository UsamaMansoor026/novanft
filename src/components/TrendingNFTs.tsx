import React from "react";
import TrendingCard from "./TrendingCard";
import type { ITrendingNFT } from "../interfaces/interface";
import creator1 from "../assets/creator3.png";
import creator2 from "../assets/creator1.png";
import creator3 from "../assets/creator5.png";

const trendingNFTs: ITrendingNFT[] = [
  {
    id: 1,
    title: "Neon Samurai",
    creator: "DreamChain",
    imageUrl: creator1,
    price: "2.5 ETH",
  },
  {
    id: 2,
    title: "Synthwave Dreams",
    creator: "CryptoPixel",
    imageUrl: creator2,
    price: "1.8 ETH",
  },
  {
    id: 3,
    title: "Galactic Tiger",
    creator: "PixelMint",
    imageUrl: creator3,
    price: "3.1 ETH",
  },
];

const TrendingNFTs: React.FC = () => {
  return (
    <section className="py-16 bg-background text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-10 text-center">Trending NFTs</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {trendingNFTs.map((nft) => (
            <TrendingCard key={nft.id} {...nft} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingNFTs;
