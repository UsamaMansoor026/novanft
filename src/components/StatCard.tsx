import React from "react";
import type { IStat } from "../interfaces/interface";

const StatCard: React.FC<IStat> = ({ value, label }) => {
  return (
    <div className="flex flex-col items-center justify-center bg-gradient-to-b from-primary-start to-primary-end p-6 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300">
      <h3 className="text-4xl font-bold text-white">{value}</h3>
      <p className="text-gray-300">{label}</p>
    </div>
  );
};

export default StatCard;
