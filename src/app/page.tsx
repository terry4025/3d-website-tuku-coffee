"use client";

import { useState, useEffect } from "react";
import SequenceScroll from "@/components/SequenceScroll";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import TextReveal from "@/components/TextReveal";
import BentoGrid from "@/components/BentoGrid";
import Stats from "@/components/Stats";
import Testimonial from "@/components/Testimonial";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ImageTextReveal from "@/components/ImageTextReveal";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  // We simulate a basic loading timeout, but SequenceScroll itself loads images.
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative w-full bg-[#E5E5E5] text-black selection:bg-black selection:text-white">
      <Navbar />
      <Preloader isLoading={isLoading} />

      {/* 192 frames in the sequence folder */}
      <SequenceScroll frameCount={192} />

      {/* 
        The rest of the sections wrapped to overlap the hero properly.
        -mt-[100vh] so it scrolls *over* the 100vh sticky canvas sequence
      */}
      <div className="relative z-10 -mt-[100vh] bg-[#E5E5E5] w-full min-h-screen pt-[100vh]">

        {/* About Section - Text Reveal */}
        <section className="w-full bg-[#E5E5E5] border-t border-black/10">
          <TextReveal value="Tuku coffee is more than just a beverage it is a testament to the art of roasting pouring our passion into every single cup you taste." />
        </section>

        {/* Bento Grid Features */}
        <section className="py-24 w-full">
          <BentoGrid />
        </section>

        {/* New Image Text Reveal Section */}
        <section className="w-full border-t border-black/10">
          <ImageTextReveal
            value="Crafted with precision, our dark roast brings out the deepest, most complex notes of every single bean we roast."
            imageSrc="/images/roast.png"
            imageAlt="Artisanal coffee roasting process"
          />
        </section>

        {/* Stats */}
        <Stats />

        {/* Testimonial slider full screen */}
        <Testimonial />

        {/* CTA */}
        <CTA />

        {/* Footer */}
        <Footer />

      </div>
    </main>
  );
}
