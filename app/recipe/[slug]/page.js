import Header from "@/components/Header";
import recipesData from "../../../data.json";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import RecipeCard from "@/components/RecipeCard";

export default function RecipeDetail({ params }) {
  const recipe = recipesData.find((r) => r.slug === params.slug);

  if (!recipe) {
    return (
      <main className="mx-auto flex min-h-screen w-full flex-col bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-8">
          <p className="mb-2 text-sm">Recipe not found.</p>
          <Link href="/recipes" className="font-medium text-teal-600 underline">
            Back to recipes
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen flex-col bg-white">
      <Header />

      <div className="mx-auto w-full max-w-6xl px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 text-xs text-gray-500">
          <Link href="/recipes" className="text-teal-600 underline">
            Recipes
          </Link>
          <span className="mx-1">/</span>
          <span className="text-gray-800">{recipe.title}</span>
        </div>

        {/* Two-column layout */}
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Left column: image */}
          <div className="flex-1">
            <Image
              src={recipe.image.large.replace("./", "/")}
              alt={recipe.title}
              width={800}
              height={500}
              className="w-full rounded-xl object-cover shadow-md"
            />
          </div>

          {/* Right column: text content */}
          <div className="flex flex-1 flex-col gap-6">
            {/* Title & Description */}
            <div>
              <h1 className="mb-2 text-3xl font-extrabold text-gray-800">
                {recipe.title}
              </h1>
              <p className="text-gray-600">{recipe.overview}</p>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-700">
              <span className="flex items-center gap-1">
                <img
                  src="/icon-servings.svg"
                  alt="servings"
                  className="h-4 w-4"
                />
                <span>Servings:</span> {recipe.servings}
              </span>
              <span className="flex items-center gap-1">
                <img
                  src="/icon-prep-time.svg"
                  alt="prep time"
                  className="h-4 w-4"
                />
                <span>Prep:</span> {recipe.prepMinutes} min
              </span>
              <span className="flex items-center gap-1">
                <img
                  src="/icon-cook-time.svg"
                  alt="cook time"
                  className="h-4 w-4"
                />
                <span>Cook:</span> {recipe.cookMinutes} min
              </span>
            </div>

            {/* Ingredients */}
            <section>
              <h2 className="mb-2 text-xl font-extrabold text-gray-800">
                Ingredients
              </h2>
              <ul className="space-y-1 text-sm text-gray-700">
                {recipe.ingredients.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <img
                      src="/icon-bullet-point.svg"
                      alt="bullet-icon"
                      className="mt-1 mr-2 h-4 w-4"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Instructions */}
            <section>
              <h2 className="mb-2 text-xl font-extrabold text-gray-800">
                Instructions
              </h2>
              <ol className="space-y-2 text-sm text-gray-700">
                {recipe.instructions.map((step, index) => (
                  <li key={index} className="flex items-start">
                    <img
                      src="/icon-bullet-point.svg"
                      alt="bullet-icon"
                      className="mt-1 mr-2 h-4 w-4"
                    />
                    {step}
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>

        {/* Related Recipes */}
        <section className="mt-12">
          <h3 className="mb-4 text-xl font-extrabold text-gray-800">
            More recipes
          </h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {recipesData
              .filter((r) => r.slug !== recipe.slug)
              .map((r) => (
                <RecipeCard key={r.slug} recipe={r} />
              ))}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
