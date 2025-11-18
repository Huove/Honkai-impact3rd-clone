"use client";

import Image from "next/image";
import { useState, useEffect } from "react"
import { motion } from "framer-motion";

const features = [
  { image: "/Slide_6/6.1.webp" },
  { image: "/Slide_6/6.2.webp" },
  { image: "/Slide_6/6.3.webp" },
  { image: "/Slide_6/6.4.webp" },
  { image: "/Slide_6/6.5.webp" },
];

export default function MapsCarousel() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? features.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === features.length - 1 ? 0 : prev + 1));
  };

  const prevIndex = (current - 1 + features.length) % features.length;
  const nextIndex = (current + 1) % features.length;

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 8000);

    return () => clearInterval(interval);
  }, [current]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center">
      <div className="relative flex items-center justify-center w-full max-w-6xl px-6">

        <button
          onClick={prevSlide}
          className="absolute -left-105 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full"
        >
          <Image src="/Slide_6/kiri.webp" alt="Prev" width={60} height={60} />
        </button>

        <div className="flex items-center justify-center gap-4">
          {[prevIndex, current, nextIndex].map((idx, i) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0.6, scale: i === 1 ? 0.9 : 0.8 }}
              animate={{ 
                opacity: i === 1 ? 1 : 0.6, 
                scale: i === 1 ? 1 : 0.85 
              }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className={`
                relative overflow-hidden
                ${i === 1 ? "w-[650px] h-[450px] z-10"
                          : "w-[500px] h-[350px] -mx-100"}
              `}
            >
              <Image
                src={features[idx].image}
                alt={`Slide ${idx}`}
                fill
                className="object-cover"
              />
            </motion.div>
          ))}
        </div>

        <button
          onClick={nextSlide}
          className="absolute -right-105 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full"
        >
          <Image src="/Slide_6/kanan.webp" alt="Next" width={60} height={60} />
        </button>
      </div>
    </main>
  );
}