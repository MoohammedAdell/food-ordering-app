import AboutUs from "@/components/AboutUs";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import Menu from "@/components/Menu";
import React from "react";

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <Menu />
      <AboutUs/>
    </>
  );
}
