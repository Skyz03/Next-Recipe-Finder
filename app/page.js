import Image from "next/image";

export default function Home() {
  return (
    <main className="font-sans min-h-screen grid grid-rows-[20px_1fr_20px] items-center justify-items-center p-8 pb-20 gap-16 sm:p-20">
      {/* Hero Section */}
      <section className="text-center max-w-3xl">
        <h1 className="text-3xl font-bold mb-4">Healthy meals, zero fuss</h1>
        <p className="text-lg mb-6">
          Discover eight quick, whole-food recipes that you can cook tonight—no
          processed junk, no guesswork.
        </p>
        <button className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition">
          Start exploring
        </button>
      </section>

      {/* Hero Image */}
      <div>
        <Image
          src="/image-home-hero-large.webp"
          alt="A delicious spread of healthy dishes"
          width={800}
          height={600}
          className="rounded-lg shadow-lg"
          priority
        />
      </div>

      {/* Features Section */}
      <section className="max-w-4xl text-center">
        <h2 className="text-2xl font-semibold mb-8">What you'll get</h2>

        <div className="grid sm:grid-cols-3 gap-8 text-left sm:text-center">
          <article>
            <h3 className="text-xl font-medium">Whole-food recipes</h3>
            <p>Each dish uses everyday, unprocessed ingredients.</p>
          </article>
          <article>
            <h3 className="text-xl font-medium">Minimum fuss</h3>
            <p>
              All recipes are designed to make eating healthy quick and easy.
            </p>
          </article>
          <article>
            <h3 className="text-xl font-medium">Search in seconds</h3>
            <p>
              Filter by name or ingredient and jump straight to the recipe you
              need.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
