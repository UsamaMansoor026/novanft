import React from "react";
import Hero from "../components/Hero";
import FeaturedCollection from "../components/FeaturedCollection";
import TopCreators from "../components/TopCreators";
import HowItWorks from "../components/HowItWorks";
import Stats from "../components/Stats";
import TrendingNFTs from "../components/TrendingNFTs";
import Testimonials from "../components/Testimonials";
import CallToAction from "../components/CallToAction";

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <FeaturedCollection />
      <TopCreators />
      <HowItWorks />
      <Stats />
      <TrendingNFTs />
      <Testimonials />
      <CallToAction />
    </>
  );
};

export default Home;
