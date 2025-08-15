import recipesData from "../../../data.json";
import Image from "next/image";
import Link from "next/link";

export default function RecipeDetail({ params }) {
  const recipe = recipesData.find((r) => r.slug === params.slug);

  if (!recipe) {
    return (
      <main
        style={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          backgroundColor: "#f0fdf4",
          color: "#14532d",
          fontFamily: "Inter, system-ui, sans-serif",
          padding: "1rem",
        }}
      >
        <p style={{ fontSize: "1rem" }}>Recipe not found.</p>
        <Link
          href="/recipes"
          style={{
            color: "#16a34a",
            textDecoration: "underline",
            fontWeight: 500,
          }}
        >
          Back to recipes
        </Link>
      </main>
    );
  }

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: "#f0fdf4",
        color: "#14532d",
        fontFamily: "Inter, system-ui, sans-serif",
        padding: "1rem",
      }}
    >
      <Link
        href="/recipes"
        style={{
          marginBottom: "1rem",
          display: "inline-block",
          color: "#16a34a",
          textDecoration: "underline",
          fontWeight: 500,
        }}
      >
        ← Back to recipes
      </Link>

      <Image
        src={recipe.image.large.replace("./", "/")}
        alt={recipe.title}
        width={800}
        height={500}
        style={{
          marginBottom: "1.5rem",
          height: "16rem",
          width: "100%",
          objectFit: "cover",
          borderRadius: "0.5rem",
          boxShadow:
            "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)",
        }}
      />

      <h1
        style={{
          marginBottom: "0.5rem",
          fontSize: "1.875rem",
          fontWeight: 800,
          color: "#14532d",
        }}
      >
        {recipe.title}
      </h1>
      <p
        style={{
          marginBottom: "1rem",
          fontSize: "1rem",
          color: "#4b5563", // text-gray-600 equivalent
        }}
      >
        {recipe.overview}
      </p>
      <p
        style={{
          marginBottom: "1.5rem",
          fontSize: "0.875rem",
          color: "#6b7280", // text-gray-500 equivalent
        }}
      >
        Servings: {recipe.servings} | Prep: {recipe.prepMinutes} min | Cook:{" "}
        {recipe.cookMinutes} min
      </p>

      <section style={{ marginBottom: "1.5rem" }}>
        <h2
          style={{
            marginBottom: "0.5rem",
            fontSize: "1.25rem",
            fontWeight: 600,
            color: "#14532d",
          }}
        >
          Ingredients
        </h2>
        <ul
          style={{
            listStyleType: "disc",
            paddingLeft: "1.25rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.25rem",
          }}
        >
          {recipe.ingredients.map((item, index) => (
            <li key={index} style={{ fontSize: "1rem" }}>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2
          style={{
            marginBottom: "0.5rem",
            fontSize: "1.25rem",
            fontWeight: 600,
            color: "#14532d",
          }}
        >
          Instructions
        </h2>
        <ol
          style={{
            listStyleType: "decimal",
            paddingLeft: "1.25rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
          }}
        >
          {recipe.instructions.map((step, index) => (
            <li key={index} style={{ fontSize: "1rem" }}>
              {step}
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
