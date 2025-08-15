"use client";
import { useState } from "react";
import recipesData from "../../data.json";
import Image from "next/image";
import Link from "next/link";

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
    <main className="p-4">
      {/* Hero */}
      <section className="mb-6">
        <h1 className="text-2xl font-bold">
          Explore our simple, healthy recipes
        </h1>
        <p className="mt-2 text-gray-700">
          Discover quick, whole-food dishes that fit real-life schedules and
          taste amazing. Use the search bar and filters to find the perfect
          recipe.
        </p>
      </section>

      {/* Search + Filters */}
      <section className="my-6 flex flex-col gap-4 sm:flex-row">
        <input
          type="text"
          placeholder="Search recipes by name or ingredient"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 rounded border px-3 py-2"
        />

        <select
          value={maxPrepTime}
          onChange={(e) => setMaxPrepTime(e.target.value)}
          className="w-44 rounded border px-3 py-2"
        >
          <option value="">Max prep time</option>
          <option value="1">1 min</option>
          <option value="5">5 min</option>
          <option value="10">10 min</option>
          <option value="20">20 min</option>
          <option value="30">30 min</option>
        </select>

        <select
          value={maxCookTime}
          onChange={(e) => setMaxCookTime(e.target.value)}
          className="w-44 rounded border px-3 py-2"
        >
          <option value="">Max cook time</option>
          <option value="10">10 min</option>
          <option value="20">20 min</option>
          <option value="30">30 min</option>
        </select>
      </section>

      {/* Recipe List */}
      <section>
        {filteredRecipes.length > 0 ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRecipes.map((recipe) => (
              <li key={recipe.id} className="overflow-hidden rounded-lg border">
                <Link href={`/recipe/${recipe.slug}`}>
                  <Image
                    src={recipe.image.small.replace("./", "/")}
                    alt={recipe.title}
                    width={400}
                    height={300}
                    className="h-48 w-full object-cover"
                  />
                  <div className="p-4">
                    <h2 className="text-lg font-semibold">{recipe.title}</h2>
                    <p className="text-sm text-gray-600">{recipe.overview}</p>
                    <p className="mt-2 text-sm text-gray-500">
                      Prep: {recipe.prepMinutes} min | Cook:{" "}
                      {recipe.cookMinutes} min
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-600">No recipes match your filters.</p>
        )}
      </section>
    </main>
  );
}
