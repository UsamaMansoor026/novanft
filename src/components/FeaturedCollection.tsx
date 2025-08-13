import React from "react";
import NFTCard from "./NFTCard";
import type { NFTCardProps } from "../interfaces/interface";

const sampleNFTs: NFTCardProps[] = [
  {
    image:
      "https://images.unsplash.com/photo-1592093474530-86874167e896?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTl8fG5mdCUyMGNvc21pYyUyMHNwYWNlJTIwYXJ0JTIwbmVvbnxlbnwwfHwwfHx8MA%3D%3D",
    title: "Cosmic Dream",
    price: "2.5 ETH",
    creator: "Digital Monk",
  },
  {
    image:
      "https://images.unsplash.com/photo-1543411057-ca6b7a428d2e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fGN5YmVycHVuayUyMHNhbXVyYWklMjBuZW9uJTIwY2l0eXxlbnwwfHwwfHx8MA%3D%3D",
    title: "Neon Samurai",
    price: "3.1 ETH",
    creator: "Cyber Yakuza",
  },
  {
    image:
      "https://images.unsplash.com/photo-1627463518755-26353ab4063c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fG5mdCUyMG93bCUyMG5lb24lMjBjeWJlcnB1bmt8ZW58MHx8MHx8fDA%3D",
    title: "Meta Owl",
    price: "1.9 ETH",
    creator: "OwlVision",
  },
  {
    image:
      "https://plus.unsplash.com/premium_photo-1721235402300-ab9207892b8d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c3BhY2UlMjBmb3glMjBuZnQlMjBpbGx1c3RyYXRpb258ZW58MHx8MHx8fDA%3D",
    title: "Galactic Fox",
    price: "4.0 ETH",
    creator: "Pixel Hunter",
  },
  {
    image:
      "https://images.pexels.com/photos/29832996/pexels-photo-29832996.jpeg",
    title: "Holographic Tiger",
    price: "5.2 ETH",
    creator: "NeonBeast",
  },
  {
    image:
      "https://images.pexels.com/photos/33379899/pexels-photo-33379899.jpeg",
    title: "Synthwave City",
    price: "3.8 ETH",
    creator: "RetroPixel",
  },
  {
    image: "https://images.pexels.com/photos/2803247/pexels-photo-2803247.jpeg",
    title: "Quantum Jellyfish",
    price: "2.2 ETH",
    creator: "AquaPixel",
  },
  {
    image: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg",
    title: "Cyber Panther",
    price: "6.1 ETH",
    creator: "DarkCircuit",
  },
];

const FeaturedCollection: React.FC = () => {
  return (
    <section className="mt-26 py-16 bg-primary-bg text-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Featured Collection
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {sampleNFTs.map((nft, index) => (
            <NFTCard
              key={index}
              image={nft.image}
              title={nft.title}
              price={nft.price}
              creator={nft.creator}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;
