import Image from "next/image";
import Link from "next/link";

function RecipeCard({ recipe }) {
  return (
    <div className="max-w-sm rounded-lg border border-gray-200 bg-white shadow-md transition-shadow duration-300 hover:shadow-lg">
      <Image
        src={recipe.image.large.replace("./", "/")}
        alt={recipe.title}
        width={400}
        height={250}
        className="h-48 w-full rounded-t-lg object-cover"
      />
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-800">{recipe.title}</h3>
        <p className="mt-2 text-gray-600">{recipe.overview}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="mb-3 flex items-center space-x-2 px-4 text-xs">
            <span className="flex items-center space-x-1 px-2 py-1 text-gray-700">
              <img src="/icon-servings.svg" alt="servings" />
              <span>Servings:</span> {recipe.servings}
            </span>
            <span className="flex items-center space-x-1 px-2 py-1 text-gray-700">
              <img src="/icon-prep-time.svg" alt="prep time" />
              <span>Prep:</span> {recipe.prepMinutes} min
            </span>
            <span className="flex items-center space-x-1 px-2 py-1 text-gray-700">
              <img src="/icon-cook-time.svg" alt="cook time" />
              <span>Cook:</span> {recipe.cookMinutes} min
            </span>
          </div>
        </div>

        <Link
          href={`/recipe/${recipe.slug}`}
          className="mt-4 block rounded-md bg-green-700 p-4 text-center font-semibold text-white transition-colors duration-200 hover:bg-green-600 hover:underline"
        >
          View Recipe
        </Link>
      </div>
    </div>
  );
}
export default RecipeCard;
