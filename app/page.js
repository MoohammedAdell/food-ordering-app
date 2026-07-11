import HeroSection from "./components/HeroSection";
import Menu from "./components/Menu";
import React from "react";
import AboutUs from "./components/AboutUs";

export default function Home() {
  return (
    <>
      <HeroSection />
      <Menu />
      <AboutUs/>
    </>
  );
}
