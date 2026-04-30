"use client";

import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

export default function Home() {

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // SMOOTH SCROLL
    const lenis = new Lenis({ smooth: true });
    function raf(time: any) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // STICKY IMAGE ANIMATION
    gsap.to(".image-scale", {
      scale: 1.2,
      scrollTrigger: {
        trigger: ".image-container",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // TEXT REVEAL
    gsap.from(".fade-up", {
      opacity: 0,
      y: 100,
      duration: 1,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".fade-up",
        start: "top 85%",
      },
    });

  }, []);

  return (
    <main className="bg-black text-white">

      {/* HERO */}
      <section className="h-screen flex items-center justify-center text-center px-6">
        <h1 className="text-6xl md:text-7xl font-semibold">
          Immersive Experience
        </h1>
      </section>

      {/* STICKY IMAGE SECTION */}
      <section className="image-container h-[200vh] relative">

        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
          
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1400"
            className="image-scale w-[80%] rounded-2xl"
          />

        </div>

      </section>

      {/* CONTENT */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h2 className="fade-up text-5xl">Creative Development</h2>
        <p className="fade-up mt-4 text-gray-400 max-w-xl">
          We craft premium digital products with smooth interaction and modern design
        </p>
      </section>

      {/* GRID IMAGE */}
      <section className="min-h-screen grid md:grid-cols-2 gap-10 p-10">

        <div className="fade-up group overflow-hidden rounded-xl">
          <img
            src="https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1200"
            className="group-hover:scale-110 transition duration-700"
          />
        </div>

        <div className="fade-up group overflow-hidden rounded-xl">
          <img
            src="https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=1200"
            className="group-hover:scale-110 transition duration-700"
          />
        </div>

      </section>

      {/* FOOTER */}
      <section className="h-screen flex items-center justify-center">
        <h2 className="fade-up text-4xl">Let’s Build Something Great</h2>
      </section>

    </main>
  );
}