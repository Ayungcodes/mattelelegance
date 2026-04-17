"use client"; // Required for Next.js App Router hooks

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";

// Replace these with your actual high-res assets
const slides = [
  {
    id: 1,
    image: "/images/mattelhero1.jpeg",
    title: "Elevate Your Style with Luxury Afrocentric Fashion",
    sub: "Shop premium ready-to-wear pieces.",
  },
  {
    id: 2,
    image: "/images/mattelhero1.jpeg",
    title: "Modern Elegance Meets Cultural Heritage",
    sub: "Discover the new Mattelegance collection.",
  },
  {
    id: 3,
    image: "/images/mattelhero1.jpeg",
    title: "Crafted for Impact, Designed for Comfort",
    sub: "Limited edition designs for the bold.",
  },
  {
    id: 4,
    image: "/images/mattelhero4.jpeg",
    title: "Beautifully Bold, Unapologetically You",
    sub: "Limited edition designs for the bold.",
  },
];

const HeroSlider = () => {
  const [index, setIndex] = useState(0);

  //   auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-screen bg-black overflow-hidden flex items-center">
      {/* bg layer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slides[index].id}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.6, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slides[index].image}
            alt="Mattelegance Fashion"
            fill
            priority
            className="object-cover object-top"
          />
        </motion.div>
      </AnimatePresence>

      {/* modern gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

      {/* content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full text-white">
        <div className="max-w-3xl flex flex-col items-start gap-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={slides[index].id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-serif font-medium leading-[1.1] mb-6">
                {slides[index].title}
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 font-light mb-10">
                {slides[index].sub}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* CTA button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 w-full sm:w-auto">
            <a
              href="/shop"
              className="group flex items-center justify-center gap-3 bg-white text-black px-10 py-5 rounded-full hover:bg-gold-500 hover:text-yellow-700 transition-all duration-300 shadow-xl"
            >
              Shop Now
              <ShoppingBag
                size={22}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="/collection"
              className="group flex items-center justify-center gap-2.5 text-white px-10 py-5 rounded-full border border-white/40 backdrop-blur-sm hover:border-gold-400 transition-all duration-300"
            >
              View Collection
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
          </div>
        </div>
      </div>

      {/* bg progress indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`h-1 transition-all duration-500 rounded-full ${i === index ? "w-12 bg-white" : "w-4 bg-white/30"}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
