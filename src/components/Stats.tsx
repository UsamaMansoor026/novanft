import React from "react";
import StatCard from "./StatCard";
import type { IStat } from "../interfaces/interface";

const stats: IStat[] = [
  { id: 1, value: "50K+", label: "NFTs Minted" },
  { id: 2, value: "12K+", label: "Active Creators" },
  { id: 3, value: "150K+", label: "Marketplace Users" },
  { id: 4, value: "200+", label: "Collections Launched" },
];

const Stats: React.FC = () => {
  return (
    <section className="py-16 bg-background text-white">
      <div className="container mx-auto px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.id} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
