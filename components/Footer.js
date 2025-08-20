const socials = ["instagram", "bluesky", "tiktok"];

function Footer() {
  return (
    <footer className="mt-12 text-center md:text-left">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
        <div className="flex gap-4">
          {socials.map((icon) => (
            <img
              key={icon}
              src={`/icon-${icon}.svg`}
              alt={icon}
              className="h-6 w-6 transition-opacity duration-200 hover:opacity-75 sm:h-7 sm:w-7"
            />
          ))}
        </div>
        <p className="text-base font-medium text-green-700">
          Made with ❤️ and 🥑
        </p>
      </div>
    </footer>
  );
}

export default Footer;
