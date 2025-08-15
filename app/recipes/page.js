export default function RecipesPage() {
  const recipes = [
    { title: "Recipe 1", description: "Quick and easy recipe description." },
    { title: "Recipe 2", description: "Another delicious recipe to try." },
    { title: "Recipe 3", description: "A simple recipe for a busy day." },
  ];

  return (
    <main className="p-4">
      {/* Hero */}
      <section className="mb-6">
        <h1 className="text-2xl font-bold">
          Explore our simple, healthy recipes
        </h1>
        <p className="mt-2 text-gray-700">
          Discover eight quick, whole-food dishes that fit real-life schedules
          and taste amazing. Use the search bar to find a recipe by name or
          ingredient, or simply scroll the list and let something delicious
          catch your eye.
        </p>
      </section>

      {/* Search Bar */}
      <section className="my-6 flex flex-col gap-4 sm:flex-row">
        <label className="sr-only" htmlFor="search">
          Search recipes
        </label>
        <input
          id="search"
          type="text"
          placeholder="Search recipes by name or ingredient"
          aria-label="Search recipes"
          className="flex-1 rounded border px-3 py-2"
        />

        <label className="sr-only" htmlFor="maxPrepTime">
          Max prep time
        </label>
        <input
          id="maxPrepTime"
          type="number"
          min="0"
          placeholder="Max prep time (min)"
          aria-label="Max prep time"
          className="w-40 rounded border px-3 py-2"
        />

        <label className="sr-only" htmlFor="maxCookTime">
          Max cook time
        </label>
        <input
          id="maxCookTime"
          type="number"
          min="0"
          placeholder="Max cook time (min)"
          aria-label="Max cook time"
          className="w-40 rounded border px-3 py-2"
        />
      </section>

      {/* Recipe List */}
      <section>
        <ul className="space-y-4">
          {recipes.map((recipe, index) => (
            <li key={index} className="border-b pb-2">
              <h2 className="text-lg font-semibold">{recipe.title}</h2>
              <p className="text-gray-600">{recipe.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
