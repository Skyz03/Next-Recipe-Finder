"use client";
import { useState } from "react";
import recipesData from "../../data.json";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function RecipesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [maxPrepTime, setMaxPrepTime] = useState("");
  const [maxCookTime, setMaxCookTime] = useState("");

  const filteredRecipes = recipesData.filter((recipe) => {
    const matchesSearch =
      recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipe.overview.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPrep =
      !maxPrepTime || recipe.prepMinutes <= Number(maxPrepTime);

    const matchesCook =
      !maxCookTime || recipe.cookMinutes <= Number(maxCookTime);

    return matchesSearch && matchesPrep && matchesCook;
  });

  return (
    <main className="mx-auto flex min-h-screen flex-col bg-white text-gray-800">
      <Header />

      <div className="mx-auto w-full max-w-6xl flex-1 space-y-16 px-4 py-12">
        {/* Hero */}
        <section className="space-y-4 text-center">
          <h1 className="text-3xl font-extrabold text-gray-800 lg:text-4xl">
            Explore our simple, healthy recipes
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Discover eight quick, whole-food dishes that fit real-life schedules
            and taste amazing. Use the search bar to find a recipe by name or
            ingredient, or simply scroll the list and let something delicious
            catch your eye.
          </p>
        </section>

        {/* Search + Filters */}
        <section className="space-y-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            {/* Filters */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="relative">
                <select
                  value={maxPrepTime}
                  onChange={(e) => setMaxPrepTime(e.target.value)}
                  className="w-full appearance-none rounded-md border border-gray-200 px-3 py-2 pr-10 shadow-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600 focus:outline-none sm:w-44"
                >
                  <option value="">Max prep time</option>
                  <option value="1">1 min</option>
                  <option value="5">5 min</option>
                  <option value="10">10 min</option>
                  <option value="20">20 min</option>
                  <option value="30">30 min</option>
                </select>
                <Image
                  src="/icon-chevron-down.svg"
                  alt="Dropdown arrow"
                  width={16}
                  height={16}
                  className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-gray-500"
                />
              </div>

              <div className="relative">
                <select
                  value={maxCookTime}
                  onChange={(e) => setMaxCookTime(e.target.value)}
                  className="w-full appearance-none rounded-md border border-gray-200 px-3 py-2 pr-10 shadow-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600 focus:outline-none sm:w-44"
                >
                  <option value="">Max cook time</option>
                  <option value="10">10 min</option>
                  <option value="20">20 min</option>
                  <option value="30">30 min</option>
                </select>
                <Image
                  src="/icon-chevron-down.svg"
                  alt="Dropdown arrow"
                  width={16}
                  height={16}
                  className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-gray-500"
                />
              </div>
            </div>

            {/* Search */}
            <input
              type="text"
              placeholder="Search recipes by name or ingredient"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-md border border-gray-200 px-3 py-2 shadow-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600 focus:outline-none sm:w-72"
            />
          </div>
        </section>

        {/* Divider */}

        {/* Recipe List */}
        <section className="space-y-6">
          {filteredRecipes.length > 0 ? (
            <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredRecipes.map((recipe) => (
                <li
                  key={recipe.id}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
                >
                  <Image
                    src={recipe.image.small.replace("./", "/")}
                    alt={recipe.title}
                    width={400}
                    height={300}
                    className="h-48 w-full object-cover"
                  />
                  <div className="space-y-2 p-4">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {recipe.title}
                    </h3>
                    <p className="text-sm text-gray-600">{recipe.overview}</p>
                    <p className="text-sm text-gray-500">
                      Prep: {recipe.prepMinutes} min | Cook:{" "}
                      {recipe.cookMinutes} min
                    </p>

                    {/* View Recipe button */}
                    <Link
                      href={`/recipe/${recipe.slug}`}
                      className="mt-3 inline-block rounded-md bg-teal-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-teal-700 focus:ring-2 focus:ring-teal-600 focus:outline-none"
                    >
                      View Recipe
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No recipes match your filters.</p>
          )}
        </section>
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
