"use client";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="font-sans min-h-screen flex flex-col bg-white text-black">
      {/* Header */}
      <header className="w-full bg-white shadow-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="text-lg font-bold">Healtyy Recipe Finder</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex gap-8">
            {["Home", "About", "Recipes"].map((item) => (
              <a
                key={item}
                href={item === "Home" ? "#" : `#${item.toLowerCase()}`}
                className="hover:text-green-600 transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <button className="hidden md:block px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors hover:cursor-pointer">
            Browse Recipes
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col gap-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {[...Array(3)].map((_, i) => (
              <span key={i} className="w-6 h-0.5 bg-black" />
            ))}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="grid place-items-center p-8 sm:p-20 flex-1 text-center">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold mb-4">Healthy meals, zero fuss</h1>
          <p className="text-lg mb-6">
            Discover eight quick, whole-food recipes you can cook tonight—no
            processed junk, no guesswork.
          </p>
          <button className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition-colors">
            Start exploring
          </button>
        </div>
      </section>

      {/* Hero Image */}
      <section className="relative w-full">
        {/* Background Pattern */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/pattern-squiggle-1.svg"
            alt=""
            width={1600}
            height={1200}
            layout="responsive"
            quality={100}
            priority
            className="object-cover -top-1/5"
          />
        </div>

        {/* Main Image */}
        <div className="relative z-10 grid place-items-center p-8 sm:p-20">
          <Image
            src="/image-home-hero-large.webp"
            alt="A delicious spread of healthy dishes"
            width={1200}
            height={1000}
            className="rounded-lg shadow-lg"
            priority
          />
        </div>
      </section>

      {/* Features */}
      <section id="about" className="max-w-4xl mx-auto text-center p-8 sm:p-20">
        <h2 className="text-2xl font-semibold mb-8">What you'll get</h2>
        <div className="grid sm:grid-cols-3 gap-8">
          {[
            {
              icon: "/icon-whole-food-recipes.svg",
              title: "Whole-food recipes",
              text: "Each dish uses everyday, unprocessed ingredients.",
            },
            {
              icon: "/icon-minimum-fuss.svg",
              title: "Minimum fuss",
              text: "All recipes are designed to make eating healthy quick and easy.",
            },
            {
              icon: "/icon-search-in-seconds.svg",
              title: "Search in seconds",
              text: "Filter by name or ingredient and jump straight to the recipe you need.",
            },
          ].map(({ icon, title, text }) => (
            <article key={title}>
              <img src={icon} alt={title} className="mx-auto" />
              <h3 className="text-xl font-medium mt-4">{title}</h3>
              <p className="mt-2">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="flex flex-col md:flex-row items-center max-w-4xl mx-auto p-8 sm:p-20 gap-8">
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-semibold mb-8">Built for real life</h2>
          <p className="mb-6">
            Cooking shouldn't be complicated. These recipes come in under 30
            minutes of active time, fit busy schedules, and taste good enough to
            repeat.
          </p>
          <p>
            Whether you're new to the kitchen or just need fresh ideas, we've
            got you covered.
          </p>
        </div>
        <div className="flex-1 relative w-full h-64 md:h-80">
          <Image
            src="/image-home-hero-small.webp"
            alt="A delicious spread of healthy dishes"
            layout="fill"
            objectFit="cover"
            className="rounded-lg shadow-lg"
            priority
          />
        </div>
      </section>

      {/* Call-to-Action */}
      <section>
        <div
          className="max-w-4xl mx-auto p-8 sm:p-20 text-center rounded-xl relative overflow-hidden"
          style={{
            backgroundImage: "url('/image-about-beyond-the-plate-small.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="relative z-10">
            <h2 className="text-2xl font-semibold mb-8">
              Ready to cook smarter?
            </h2>
            <p className="mb-6">
              Hit the button, pick a recipe, and get dinner on the table—fast.
            </p>
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition-colors">
              Browse Recipes
            </button>
          </div>
          <div className="absolute inset-0 bg-white/70 z-0"></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-gray-600 mb-4 md:mb-0">
            © 2023 HealthyBites. All rights reserved.
          </p>
          <div className="flex gap-4">
            {["instagram", "bluesky", "tiktok"].map((icon) => (
              <img
                key={icon}
                src={`icon-${icon}.svg`}
                alt={icon}
                className="h-6 w-6"
              />
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
