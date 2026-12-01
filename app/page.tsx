import Navbar from "@/components/Navbar";

import MovieCard from "../components/MovieCard";

export default function Home() {
  const featuredMovies = [
    {
      title: "Interstellar",
      year: 2014,
      rating: 4.8,
      reviewerCount: 1250,
      featuredOpinion: "A beautiful exploration of love, time, and sacrifice.",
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

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="mx-auto flex max-w-7xl flex-col items-center px-6 py-32 text-center">
        <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-[var(--accent)]">
          A community for film lovers
        </p>

        <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
          Film deserves
          <span className="block text-[var(--accent)]">
            better conversations.
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-[var(--foreground)]/65">
          Discover movies and shows, share your perspective, and connect with
          people who love talking about what they watch.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="/movies"
            className="rounded-md bg-[var(--accent)] px-6 py-3 font-semibold text-black transition-opacity hover:opacity-85"
          >
            Explore Films
          </a>

          <a
            href="/signup"
            className="rounded-md border border-[var(--border)] px-6 py-3 font-semibold transition-colors hover:border-[var(--accent)]"
          >
            Join the Conversation
          </a>
        </div>
      </section>
      <section className="mx-auto w-full max-w-7xl px-6 pb-24">
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-[var(--accent)]">
            Community favorites
          </p>

          <h2 className="text-3xl font-bold">
            Discover something worth discussing.
          </h2>

          <p className="mt-2 text-[var(--foreground)]/60">
            Films and perspectives from the Reelrate community.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredMovies.map((movie) => (
            <MovieCard key={movie.title} {...movie} />
          ))}
        </div>
      </section>
    </main>
  );
}
