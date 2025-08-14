"use client";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="flex min-h-screen flex-col bg-green-50 font-sans text-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={200}
              height={40}
              className="rounded-full"
            />
          </div>

          {/* Navigation */}
          <nav className="hidden gap-8 text-sm font-medium md:flex">
            {["Home", "About", "Recipes"].map((item) => (
              <a
                key={item}
                href={item === "Home" ? "#" : `#${item.toLowerCase()}`}
                className="transition-colors duration-200 hover:text-green-600"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <button className="hidden items-center rounded-md bg-green-900 px-5 py-2 text-white transition-colors duration-200 hover:bg-green-700 md:inline-flex">
            Browse Recipes
          </button>

          <div className="flex items-center rounded-sm bg-gray-200 p-2">
            {/* Mobile Menu Button */}
            <button
              className="flex flex-col gap-1 md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {[...Array(3)].map((_, i) => (
                <span
                  key={i}
                  className="h-0.5 w-6 bg-gray-800 transition-all"
                />
              ))}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="grid place-items-center bg-gradient-to-b from-white px-6 py-14 text-left sm:px-20 sm:text-center">
        <div className="mx-auto max-w-lg">
          <h1 className="mb-6 text-[2.8rem] leading-tight font-extrabold text-green-900 sm:text-4xl">
            Healthy meals, zero fuss
          </h1>
          <p className="text-md mb-10 text-gray-600">
            Discover eight quick, whole-food recipes you can cook tonight — no
            processed junk, no guesswork.
          </p>
          <button className="rounded-md bg-green-800 px-6 py-3 text-white shadow transition-colors duration-200 hover:bg-green-700">
            Start Exploring
          </button>
        </div>
      </section>

      {/* Hero Image */}
      <section className="relative w-full px-6">
        {/* Background Pattern */}
        <div className="absolute inset-0 -top-7 z-0 opacity-100">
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
        <div className="relative z-10 grid place-items-center rounded-2xl border-4 border-white sm:px-20">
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
      <section id="about" className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="mb-12 text-4xl font-semibold">What you'll get</h2>
        <div className="grid gap-12 sm:grid-cols-3">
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
              className="rounded-xl transition-shadow duration-200 hover:shadow-lg"
            >
              <img
                src={icon}
                alt={title}
                className="rounded-2xl border border-gray-100 bg-white p-4 text-center"
              />
              <h3 className="mt-6 mb-3 text-3xl font-semibold text-green-900">
                {title}
              </h3>
              <p className="text-lg text-green-700">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="mx-auto flex max-w-5xl flex-col items-center gap-12 px-6 py-24 md:flex-row">
        <div className="flex-1 text-center md:text-left">
          <h2 className="mb-6 text-3xl font-semibold">Built for real life</h2>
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
        <div className="relative h-64 w-full flex-1 md:h-80">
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
          className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl p-12 text-center shadow-lg sm:p-20"
          style={{
            backgroundImage: "url('/image-about-beyond-the-plate-small.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 z-0 bg-white/80 backdrop-blur-sm"></div>
          <div className="relative z-10">
            <h2 className="mb-6 text-3xl font-semibold">
              Ready to cook smarter?
            </h2>
            <p className="mb-10 text-gray-700">
              Hit the button, pick a recipe, and get dinner on the table — fast.
            </p>
            <button className="rounded-full bg-green-600 px-6 py-3 text-white shadow transition-colors duration-200 hover:bg-green-700">
              Browse Recipes
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-gray-50 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <p className="text-sm text-gray-500">
            © 2023 HealthyBites. All rights reserved.
          </p>
          <div className="flex gap-5">
            {["instagram", "bluesky", "tiktok"].map((icon) => (
              <img
                key={icon}
                src={`icon-${icon}.svg`}
                alt={icon}
                className="h-6 w-6 transition-opacity duration-200 hover:opacity-75"
              />
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
