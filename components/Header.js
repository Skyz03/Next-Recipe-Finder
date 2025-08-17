"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

// ✅ Shared navigation items
const NAV_ITEMS = ["Home", "About", "Recipes"];

/* ------------------ Header ------------------ */
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Close mobile menu on resize & track scroll
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    const handleScroll = () => setIsScrolled(window.scrollY > 10);

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "border-b border-white/20 bg-white/70 shadow-md backdrop-blur-lg"
          : "border-b border-white/10 bg-white/40 shadow-sm backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        {/* Logo */}
        <Image src="/logo.svg" alt="Logo" width={200} height={28} />

        {/* Desktop Nav */}
        <nav className="hidden gap-8 text-lg font-medium md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href={item === "Home" ? "/" : `${item.toLowerCase()}`}
              className="font-semibold text-green-900 transition-colors hover:text-green-600"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Desktop Button */}
        <button className="hidden rounded-md bg-green-800 px-6 py-3 text-lg font-semibold text-white shadow hover:bg-green-700 md:inline-flex">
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

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg md:hidden">
          <nav className="flex flex-col gap-2 p-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={item === "Home" ? "#" : `#${item.toLowerCase()}`}
                className="rounded-lg px-4 py-3 text-xl font-semibold text-green-900 hover:bg-green-50"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="mt-4 rounded-md bg-green-800 px-6 py-3 text-lg font-semibold text-white shadow hover:bg-green-700">
              Browse Recipes
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
