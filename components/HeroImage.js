"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function HeroSection() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;

          // shrink faster and allow down to 0.5
          const newScale = Math.max(0.5, 1 - scrollY / 500);
          setScale(newScale);

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative w-full px-4 py-8 sm:px-6 sm:py-12">
      <Image
        src="/pattern-squiggle-1.svg"
        alt=""
        width={1929}
        height={1200}
        className="absolute inset-0 -top-4 z-0 object-cover opacity-100 sm:-top-7"
        priority
      />

      <div className="relative z-10 grid place-items-center">
        <Image
          src="/image-home-hero-large.webp"
          alt="A delicious spread of healthy dishes"
          width={1600}
          height={1000}
          className="rounded-2xl border-4 border-white shadow-xl transition-transform duration-300 ease-in-out sm:shadow-2xl"
          style={{
            transform: `scale(${scale})`,
          }}
          priority
        />
      </div>
    </section>
  );
}
