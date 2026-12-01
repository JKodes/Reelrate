
import Navbar from "../../components/Navbar";
import MovieCard from "../../components/MovieCard";

const movies = [
  {
    title: "Interstellar",
    year: 2014,
    rating: 4.8,
    reviewerCount: 1250,
    featuredOpinion:
      "A beautiful exploration of love, time, and sacrifice.",
    href: "/movies/interstellar",
  },
  {
    title: "Get Out",
    year: 2017,
    rating: 4.6,
    reviewerCount: 980,
    featuredOpinion:
      "A brilliant horror film with something important to say.",
    href: "/movies/get-out",
  },
  {
    title: "Everything Everywhere All at Once",
    year: 2022,
    rating: 4.7,
    reviewerCount: 870,
    featuredOpinion:
      "An unpredictable story about family, identity, and possibility.",
    href: "/movies/everything-everywhere-all-at-once",
  },
];

export default function MoviesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
          Explore Reelrate
        </p>

        <h1 className="text-4xl font-bold md:text-5xl">
          Discover Movies
        </h1>

        <p className="mt-4 max-w-2xl text-[var(--foreground)]/60">
          Find your next favorite film through community ratings,
          honest opinions, and thoughtful conversations.
        </p>

        <div className="mt-12 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Featured Films</h2>
          <span className="text-sm text-[var(--foreground)]/50">
            {movies.length} movies
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {movies.map((movie) => (
            <MovieCard key={movie.title} {...movie} />
          ))}
        </div>
      </section>
    </main>
  );
}
