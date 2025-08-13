import React from "react";
import type { ITestimonial } from "../interfaces/interface";

const TestimonialCard: React.FC<ITestimonial> = ({
  name,
  role,
  avatarUrl,
  feedback,
}) => {
  return (
    <div className="bg-card-bg rounded-xl p-6 shadow-lg hover:shadow-primary-start/50 transition-shadow duration-300 flex flex-col items-center text-center">
      <img
        src={avatarUrl}
        alt={name}
        className="w-16 h-16 rounded-full object-cover border-2 border-primary-start"
      />
      <p className="mt-4 text-body italic">"{feedback}"</p>
      <h4 className="mt-4 font-semibold text-body">{name}</h4>
      <span className="text-sm text-gray-500">{role}</span>
    </div>
  );
};

export default TestimonialCard;
