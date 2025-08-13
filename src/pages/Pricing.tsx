import React from "react";
import type { PricingPlan } from "../interfaces/interface";
import PricingCard from "../components/PricingCard";

const plans: PricingPlan[] = [
  {
    title: "Basic",
    price: "$9/mo",
    features: ["Access to marketplace", "Basic analytics", "Standard support"],
    buttonText: "Get Started",
  },
  {
    title: "Pro",
    price: "$29/mo",
    features: ["All Basic features", "Advanced analytics", "Priority support"],
    buttonText: "Choose Pro",
    popular: true,
  },
  {
    title: "Premium",
    price: "$99/mo",
    features: ["All Pro features", "Custom branding", "24/7 dedicated support"],
    buttonText: "Go Premium",
  },
];

const Pricing: React.FC = () => {
  return (
    <section className="container mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">Pricing Plans</h2>
        <p className="text-body max-w-2xl mx-auto">
          Choose the plan that fits your needs and start your NFT journey today.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {plans.map((plan, index) => (
          <PricingCard key={index} plan={plan} />
        ))}
      </div>
    </section>
  );
};

export default Pricing;
