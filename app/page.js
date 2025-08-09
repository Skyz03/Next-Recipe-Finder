"use client";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="font-sans min-h-screen flex flex-col bg-white text-black">
      {/* Header */}
      <header className="w-full bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Left - Logo */}
          <div className="flex items-center gap-2">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="text-lg font-bold">HealthyBites</span>
          </div>

          {/* Center - Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="hover:text-green-600">
              Home
            </a>
            <a href="#about" className="hover:text-green-600">
              About
            </a>
            <a href="#recipes" className="hover:text-green-600">
              Recipes
            </a>
          </nav>

          {/* Right - CTA Button */}
          <div className="hidden md:block">
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
              Browse Recipes
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col gap-1"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="w-6 h-0.5 bg-black"></span>
            <span className="w-6 h-0.5 bg-black"></span>
            <span className="w-6 h-0.5 bg-black"></span>
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="grid grid-rows-[1fr_auto] items-center justify-items-center p-8 pb-20 gap-16 sm:p-20 flex-1">
        {/* Hero Section */}
        <section className="text-center max-w-3xl">
          <h1 className="text-3xl font-bold mb-4">Healthy meals, zero fuss</h1>
          <p className="text-lg mb-6">
            Discover eight quick, whole-food recipes that you can cook
            tonight—no processed junk, no guesswork.
          </p>
          <button className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition">
            Start exploring
          </button>
        </section>
      </div>

      {/* Hero Image with Full-Width Pattern */}
      <section className="relative w-full">
        {/* Full-width Background Pattern */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/pattern-squiggle-1.svg"
            alt=""
            width={1600}
            height={1200}
            layout="responsive"
            quality={100}
            priority
            className="object-cover absolute top-[-20%] "
          />
        </div>

        {/* Hero Image inside padded container */}
        <div className="grid items-center justify-items-center p-8 pb-20 sm:p-20">
          <Image
            src="/image-home-hero-large.webp"
            alt="A delicious spread of healthy dishes"
            width={1200}
            height={1000}
            className="rounded-lg shadow-lg relative z-10"
            priority
          />
        </div>
      </section>

      {/* Features Section */}
      <section id="about" className="max-w-4xl mx-auto text-center p-8 sm:p-20">
        <h2 className="text-2xl font-semibold mb-8">What you'll get</h2>

        <div className="grid sm:grid-cols-3 gap-8 text-left sm:text-center">
          <article>
            <h3 className="text-xl font-medium">Whole-food recipes</h3>
            <p>Each dish uses everyday, unprocessed ingredients.</p>
          </article>
          <article>
            <h3 className="text-xl font-medium">Minimum fuss</h3>
            <p>
              All recipes are designed to make eating healthy quick and easy.
            </p>
          </article>
          <article>
            <h3 className="text-xl font-medium">Search in seconds</h3>
            <p>
              Filter by name or ingredient and jump straight to the recipe you
              need.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
