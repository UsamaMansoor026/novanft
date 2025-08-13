import React from "react";
import type { PricingPlan } from "../interfaces/interface";

interface PricingCardProps {
  plan: PricingPlan;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan }) => {
  return (
    <div
      className={`rounded-xl border border-gray-700 px-6 py-16 flex flex-col justify-between 
        ${
          plan.popular ? "bg-primary-start text-white" : "bg-dark-bg text-body"
        } 
        transition-transform hover:scale-105`}
    >
      <div>
        <h3 className="text-2xl font-bold mb-2">{plan.title}</h3>
        <p className="text-4xl font-bold mb-4">{plan.price}</p>
        <ul className="space-y-2 mb-6">
          {plan.features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-2">
              ✅ {feature}
            </li>
          ))}
        </ul>
      </div>
      <button
        className={`w-full py-2 px-4 cursor-pointer rounded-md 
          ${
            plan.popular
              ? "bg-white text-primary-start"
              : "bg-primary-start text-white"
          } 
          hover:bg-primary-dark transition-colors`}
      >
        {plan.buttonText}
      </button>
    </div>
  );
};

export default PricingCard;
