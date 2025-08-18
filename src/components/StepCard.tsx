import React from "react";
import type { IHowItWorksStep } from "../interfaces/interface";

const StepCard: React.FC<IHowItWorksStep> = ({ title, description, icon }) => {
  return (
    <div className="flex flex-col items-center text-center bg-gradient-to-b from-secondary-start to-secondary-end p-6 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300 border border-muted hover:border-primary-start">
      <div className="text-primary-start mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-body">{description}</p>
    </div>
  );
};

export default StepCard;
