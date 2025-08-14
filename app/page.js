"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Close mobile menu when window is resized to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    // Track scroll position for header shadow
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <main className="flex min-h-screen flex-col bg-green-50 text-green-900">
      {/* Header */}
      <header
        className={`sticky top-0 z-50 w-full border-b border-gray-100 bg-white transition-shadow duration-300 ${
          isScrolled ? "shadow-md" : "shadow-sm"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center gap-2">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={140}
              height={28}
              className="rounded-full"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden gap-8 text-lg font-medium md:flex">
            {["Home", "About", "Recipes"].map((item) => (
              <a
                key={item}
                href={item === "Home" ? "#" : `#${item.toLowerCase()}`}
                className="font-semibold text-green-900 transition-colors duration-200 hover:text-green-600"
              >
                {item}
              </a>
            ))}
          </nav>

          <button className="hidden items-center rounded-md bg-green-800 px-6 py-3 text-lg font-semibold text-white shadow hover:bg-green-700 md:inline-flex">
            Browse Recipes
          </button>

          {/* Mobile Menu Button */}
          <div className="rounded-sm bg-gray-200 p-1.5 md:hidden">
            <button
              className="flex flex-col gap-1"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {[...Array(3)].map((_, i) => (
                <span
                  key={i}
                  className={`h-0.5 w-5 bg-green-900 transition-all ${
                    menuOpen && i === 1 ? "opacity-0" : ""
                  }`}
                />
              ))}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg md:hidden">
            <nav className="flex flex-col gap-2 p-6">
              {["Home", "About", "Recipes"].map((item) => (
                <a
                  key={item}
                  href={item === "Home" ? "#" : `#${item.toLowerCase()}`}
                  className="rounded-lg px-4 py-3 text-xl font-semibold text-green-900 transition-colors hover:bg-green-50"
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="mt-4 flex items-center justify-center rounded-md bg-green-800 px-6 py-3 text-lg font-semibold text-white shadow hover:bg-green-700">
                Browse Recipes
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section - Fixed gradient direction */}
      <section
        className="grid place-items-start px-4 py-12 sm:px-20 sm:py-16 sm:text-center"
        style={{
          background:
            "linear-gradient(to bottom, rgba(22, 163, 74, 0.15), rgba(255, 255, 255, 1))",
        }}
      >
        <div className="mx-auto max-w-lg text-left sm:text-center">
          <h1 className="mb-4 text-3xl leading-tight font-extrabold text-green-900 sm:mb-6 sm:text-4xl">
            Healthy meals, zero fuss
          </h1>
          <p className="mb-6 text-lg text-green-900 sm:mb-10 sm:text-xl">
            Discover eight quick, whole-food recipes you can cook tonight — no
            processed junk, no guesswork.
          </p>
          <button className="rounded-md bg-green-800 px-5 py-3 text-lg font-semibold text-white shadow hover:bg-green-700 sm:px-6 sm:text-xl">
            Start Exploring
          </button>
        </div>
      </section>

      {/* Hero Image */}
      <section className="relative w-full px-4 py-8 sm:px-6 sm:py-12">
        <div className="absolute inset-0 -top-4 z-0 opacity-100 sm:-top-7">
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
        <div className="relative z-10 grid place-items-center rounded-2xl border-4 border-white">
          <Image
            src="/image-home-hero-large.webp"
            alt="A delicious spread of healthy dishes"
            width={1200}
            height={1000}
            className="rounded-2xl shadow-xl sm:shadow-2xl"
            priority
          />
        </div>
      </section>

      {/* Features - Darker text */}
      <section
        id="about"
        className="mx-auto max-w-5xl px-4 py-12 text-left sm:px-6 sm:py-16 sm:text-center"
      >
        <h2 className="mb-8 text-3xl font-extrabold text-green-900 sm:mb-12 sm:text-4xl">
          What you'll get
        </h2>
        <div className="grid gap-8 sm:grid-cols-3 sm:gap-12">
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
              className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg sm:p-8"
            >
              <img
                src={icon}
                alt={title}
                className="h-14 w-14 rounded-2xl bg-white p-3 sm:h-16 sm:w-16"
              />
              <h3 className="mt-4 mb-2 text-xl font-semibold text-green-900 sm:mt-6 sm:mb-3 sm:text-2xl">
                {title}
              </h3>
              <p className="text-lg text-green-900 sm:text-xl">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* About Section - Larger fonts */}
      <section className="mx-auto flex max-w-5xl flex-col items-start gap-8 px-4 py-12 text-left sm:px-6 sm:py-16 md:flex-row md:gap-12">
        <div className="flex-1">
          <h2 className="mb-4 text-3xl font-extrabold text-green-900 sm:mb-6 sm:text-4xl">
            Built for real life
          </h2>
          <p className="mb-3 text-lg text-green-900 sm:mb-5 sm:text-xl">
            Cooking shouldn't be complicated. These recipes come in under 30
            minutes of active time, fit busy schedules, and taste good enough to
            repeat.
          </p>
          <p className="text-lg text-green-900 sm:text-xl">
            Whether you're new to the kitchen or just need fresh ideas, we've
            got you covered.
          </p>
        </div>
        <div className="relative h-56 w-full flex-1 sm:h-64 md:h-80">
          <Image
            src="/image-home-hero-small.webp"
            alt="A delicious spread of healthy dishes"
            layout="fill"
            objectFit="cover"
            className="rounded-2xl shadow-lg sm:shadow-xl"
            priority
          />
        </div>
      </section>

      {/* Call-to-Action */}
      <section className="px-4 py-12 text-left sm:py-16 sm:text-center">
        <div
          className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl p-8 shadow-lg sm:p-12"
          style={{
            backgroundImage: "url('/image-about-beyond-the-plate-small.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 z-0 bg-white/80 backdrop-blur-sm"></div>
          <div className="relative z-10">
            <h2 className="mb-4 text-3xl font-extrabold text-green-900 sm:mb-6 sm:text-4xl">
              Ready to cook smarter?
            </h2>
            <p className="mb-6 text-lg text-green-900 sm:mb-10 sm:text-xl">
              Hit the button, pick a recipe, and get dinner on the table — fast.
            </p>
            <button className="rounded-full bg-green-800 px-6 py-3 text-lg font-semibold text-white shadow hover:bg-green-700 sm:text-xl">
              Browse Recipes
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-6 text-center md:text-left">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
          <div className="flex gap-4">
            {["instagram", "bluesky", "tiktok"].map((icon) => (
              <img
                key={icon}
                src={`icon-${icon}.svg`}
                alt={icon}
                className="h-6 w-6 transition-opacity duration-200 hover:opacity-75 sm:h-7 sm:w-7"
              />
            ))}
          </div>
          <p className="text-base font-medium text-green-900">
            Made with ❤️ and 🥑
          </p>
        </div>
      </footer>
    </main>
  );
}
