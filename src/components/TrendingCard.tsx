import React from "react";
import type { ITrendingNFT } from "../interfaces/interface";

const TrendingCard: React.FC<ITrendingNFT> = ({
  title,
  creator,
  imageUrl,
  price,
}) => {
  return (
    <div className="bg-card-bg rounded-xl overflow-hidden shadow-lg hover:shadow-primary-start/50 transition-shadow duration-300">
      <img src={imageUrl} alt={title} className="w-full h-64 object-cover" />
      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="text-sm text-gray-400">By {creator}</p>
        <div className="mt-2 text-primary-start font-bold">{price}</div>
      </div>
    </div>
  );
};

export default TrendingCard;
