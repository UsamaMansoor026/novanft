import React from "react";
import TestimonialCard from "./TestimonialCard";
import type { ITestimonial } from "../interfaces/interface";
import person1 from "../assets/avatar5.jpg";
import person2 from "../assets/avatar13.jpg";
import person3 from "../assets/creator6.png";

const testimonials: ITestimonial[] = [
  {
    id: 1,
    name: "Aiko Tanaka",
    role: "NFT Collector",
    avatarUrl: person3,
    feedback:
      "This platform completely changed how I buy and sell NFTs. The UI is smooth and intuitive.",
  },
  {
    id: 2,
    name: "Marcus Lee",
    role: "Digital Artist",
    avatarUrl: person2,
    feedback:
      "As an artist, I love the exposure my work gets here. The community is amazing.",
  },
  {
    id: 3,
    name: "Sophia Carter",
    role: "Crypto Enthusiast",
    avatarUrl: person1,
    feedback:
      "Fast transactions, reliable system, and a fantastic support team. Highly recommend.",
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-background text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-10 text-center">
          What Our Community Says
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
