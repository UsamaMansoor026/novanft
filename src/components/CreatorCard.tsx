import React from "react";
import type { Creator } from "../interfaces/interface";

interface CreatorCardProps {
  creator: Creator;
}

const CreatorCard: React.FC<CreatorCardProps> = ({ creator }) => {
  return (
    <div className="bg-secondary rounded-xl p-4 flex flex-col items-center shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300 border border-muted hover:border-primary-start">
      <img
        src={creator.avatar}
        alt={creator.name}
        className="w-20 h-20 rounded-full object-cover border-2 border-primary-start"
      />
      <h3 className="mt-4 text-lg font-semibold text-primary-text">
        {creator.name}
      </h3>
      <p className="text-sm text-secondary-text">
        {creator.earningsEth} ETH Earned
      </p>
    </div>
  );
};

export default CreatorCard;
