"use client";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="font-sans min-h-screen flex flex-col bg-white text-gray-900">
      {/* Header */}
      <header className="w-full bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="text-lg font-bold tracking-tight">
              Healthy Recipe Finder
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            {["Home", "About", "Recipes"].map((item) => (
              <a
                key={item}
                href={item === "Home" ? "#" : `#${item.toLowerCase()}`}
                className="hover:text-green-600 transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <button className="hidden md:inline-flex items-center px-5 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors duration-200">
            Browse Recipes
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col gap-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {[...Array(3)].map((_, i) => (
              <span key={i} className="w-6 h-0.5 bg-gray-800 transition-all" />
            ))}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="grid place-items-center px-6 py-24 sm:px-20 text-center bg-gradient-to-b from-white to-green-50">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-6">
            Healthy meals, zero fuss
          </h1>
          <p className="text-lg text-gray-600 mb-10">
            Discover eight quick, whole-food recipes you can cook tonight — no
            processed junk, no guesswork.
          </p>
          <button className="px-6 py-3 bg-green-600 text-white rounded-full shadow hover:bg-green-700 transition-colors duration-200">
            Start Exploring
          </button>
        </div>
      </section>

      {/* Hero Image */}
      <section className="relative w-full py-20">
        {/* Background Pattern */}
        <div className="absolute inset-0 z-0 opacity-30">
          <Image
            src="/pattern-squiggle-1.svg"
            alt=""
            width={1600}
            height={1200}
            layout="responsive"
            quality={100}
            priority
            className="object-cover"
          />
        </div>

        {/* Main Image */}
        <div className="relative z-10 grid place-items-center px-6 sm:px-20">
          <Image
            src="/image-home-hero-large.webp"
            alt="A delicious spread of healthy dishes"
            width={1200}
            height={1000}
            className="rounded-2xl shadow-2xl"
            priority
          />
        </div>
      </section>

      {/* Features */}
      <section id="about" className="max-w-5xl mx-auto text-center px-6 py-24">
        <h2 className="text-3xl font-semibold mb-12">What you'll get</h2>
        <div className="grid sm:grid-cols-3 gap-12">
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
            <article
              key={title}
              className="p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-200 bg-white"
            >
              <img src={icon} alt={title} className="mx-auto" />
              <h3 className="text-lg font-semibold mt-6 mb-3">{title}</h3>
              <p className="text-gray-600">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="flex flex-col md:flex-row items-center max-w-5xl mx-auto px-6 py-24 gap-12">
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl font-semibold mb-6">Built for real life</h2>
          <p className="mb-5 text-gray-600">
            Cooking shouldn't be complicated. These recipes come in under 30
            minutes of active time, fit busy schedules, and taste good enough to
            repeat.
          </p>
          <p className="text-gray-600">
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
            className="rounded-2xl shadow-xl"
            priority
          />
        </div>
      </section>

      {/* Call-to-Action */}
      <section className="px-6 py-24">
        <div
          className="max-w-4xl mx-auto p-12 sm:p-20 text-center rounded-3xl relative overflow-hidden shadow-lg"
          style={{
            backgroundImage: "url('/image-about-beyond-the-plate-small.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-0"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-semibold mb-6">
              Ready to cook smarter?
            </h2>
            <p className="mb-10 text-gray-700">
              Hit the button, pick a recipe, and get dinner on the table — fast.
            </p>
            <button className="px-6 py-3 bg-green-600 text-white rounded-full shadow hover:bg-green-700 transition-colors duration-200">
              Browse Recipes
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 py-12 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-gray-500">
            © 2023 HealthyBites. All rights reserved.
          </p>
          <div className="flex gap-5">
            {["instagram", "bluesky", "tiktok"].map((icon) => (
              <img
                key={icon}
                src={`icon-${icon}.svg`}
                alt={icon}
                className="h-6 w-6 hover:opacity-75 transition-opacity duration-200"
              />
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
