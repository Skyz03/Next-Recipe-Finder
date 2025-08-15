import recipesData from "../../../data.json";
import Image from "next/image";
import Link from "next/link";

export default function RecipeDetail({ params }) {
  const recipe = recipesData.find((r) => r.slug === params.slug);

  if (!recipe) {
    return (
      <main className="p-4">
        <p>Recipe not found.</p>
        <Link href="/recipes" className="text-blue-500 underline">
          Back to recipes
        </Link>
      </main>
    );
  }

  return (
    <main className="p-4">
      <Link
        href="/recipes"
        className="mb-4 inline-block text-blue-500 underline"
      >
        ← Back to recipes
      </Link>

      <Image
        src={recipe.image.large.replace("./", "/")}
        alt={recipe.title}
        width={800}
        height={500}
        className="mb-6 h-64 w-full rounded-lg object-cover"
      />

      <h1 className="mb-2 text-3xl font-bold">{recipe.title}</h1>
      <p className="mb-4 text-gray-600">{recipe.overview}</p>
      <p className="mb-6 text-sm text-gray-500">
        Servings: {recipe.servings} | Prep: {recipe.prepMinutes} min | Cook:{" "}
        {recipe.cookMinutes} min
      </p>

      <section className="mb-6">
        <h2 className="mb-2 text-xl font-semibold">Ingredients</h2>
        <ul className="list-disc space-y-1 pl-5">
          {recipe.ingredients.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-semibold">Instructions</h2>
        <ol className="list-decimal space-y-2 pl-5">
          {recipe.instructions.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </section>
    </main>
  );
}
