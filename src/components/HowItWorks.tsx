import React from "react";
import StepCard from "./StepCard";
import { Wallet, Search, ShoppingCart, Images } from "lucide-react";
import type { IHowItWorksStep } from "../interfaces/interface";

const steps: IHowItWorksStep[] = [
  {
    id: 1,
    title: "Connect Your Wallet",
    description:
      "Securely link your wallet to start exploring and trading NFTs.",
    icon: <Wallet size={40} />,
  },
  {
    id: 2,
    title: "Browse Collections",
    description: "Discover unique, curated NFT drops from top creators.",
    icon: <Search size={40} />,
  },
  {
    id: 3,
    title: "Make Your Purchase",
    description: "Buy with crypto in just a few clicks.",
    icon: <ShoppingCart size={40} />,
  },
  {
    id: 4,
    title: "Showcase & Trade",
    description: "Display your NFT or resell it on the marketplace.",
    icon: <Images size={40} />,
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-16 bg-background text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          How NeonPulse Works
        </h2>
        <p className="text-center text-gray-400 mb-12">
          From wallet connect to your first NFT in minutes.
        </p>
        <div className="grid gap-8 sm:grid-cols-2 ">
          {steps.map((step) => (
            <StepCard key={step.id} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
