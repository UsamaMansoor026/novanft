import React from "react";
import type { NFTCardProps } from "../interfaces/interface";

const NFTCard: React.FC<NFTCardProps> = ({ image, title, price, creator }) => {
  return (
    <div className="bg-secondary-bg rounded-xl overflow-hidden shadow-lg hover:shadow-[0_0_20px_var(--color-primary-start)] transition-all duration-300 hover:scale-105 cursor-pointer">
      <img src={image} alt={title} className="w-full h-56 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        {creator && <p className="text-sm text-gray-400">by {creator}</p>}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-primary-start font-bold">{price}</span>
          <button className="cursor-pointer px-3 py-1 text-sm rounded-lg bg-primary-start text-white hover:bg-primary-end transition-colors">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default NFTCard;
