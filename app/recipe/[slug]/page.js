import recipesData from "../../../data.json";
import Image from "next/image";
import Link from "next/link";

export default function RecipeDetail({ params }) {
  const recipe = recipesData.find((r) => r.slug === params.slug);

  if (!recipe) {
    return (
      <main className="mx-auto flex min-h-screen w-full flex-col bg-white p-4 text-gray-800">
        <p className="mb-2 text-sm">Recipe not found.</p>
        <Link href="/recipes" className="font-medium text-teal-600 underline">
          Back to recipes
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-white">
      {/* Breadcrumb */}
      <div className="px-4 py-2 text-xs text-gray-500">
        <Link href="/recipes" className="text-teal-600 underline">
          ← Back to recipes
        </Link>
      </div>

      {/* Main image */}
      <div className="w-full px-4 pt-4 pb-2">
        <Image
          src={recipe.image.large.replace("./", "/")}
          alt={recipe.title}
          width={800}
          height={500}
          className="aspect-square w-full rounded-xl object-cover shadow-md"
        />
      </div>

      {/* Title & Description */}
      <h1 className="mt-2 mb-1 px-4 text-2xl font-bold text-gray-800">
        {recipe.title}
      </h1>
      <p className="mb-4 px-4 text-sm text-gray-600">{recipe.overview}</p>

      {/* Badges */}
      <div className="mb-3 flex items-center space-x-2 px-4 text-xs">
        <span className="flex items-center space-x-1 rounded-full bg-gray-100 px-2 py-1 text-gray-700">
          <span>Servings:</span> {recipe.servings}
        </span>
        <span className="flex items-center space-x-1 rounded-full bg-gray-100 px-2 py-1 text-gray-700">
          <span>Prep:</span> {recipe.prepMinutes} min
        </span>
        <span className="flex items-center space-x-1 rounded-full bg-gray-100 px-2 py-1 text-gray-700">
          <span>Cook:</span> {recipe.cookMinutes} min
        </span>
      </div>

      <hr className="my-4 border-t" />

      {/* Ingredients */}
      <section>
        <h2 className="mt-4 mb-2 px-4 text-xl font-semibold text-gray-800">
          Ingredients
        </h2>
        <ul className="mb-2 list-outside list-disc px-6 text-sm text-gray-700">
          {recipe.ingredients.map((item, index) => (
            <li key={index} className="mb-1">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <hr className="my-4 border-t" />

      {/* Instructions */}
      <section className="px-4">
        <h2 className="mt-4 mb-2 text-xl font-semibold text-gray-800">
          Instructions
        </h2>
        <ol className="list-inside list-decimal text-sm text-gray-700">
          {recipe.instructions.map((step, index) => (
            <li key={index} className="mb-1">
              {step}
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
