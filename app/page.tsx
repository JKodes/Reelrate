import Navbar from "@/components/Navbar";

export default function Home() {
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
          Discover movies and shows, share your perspective, and connect
          with people who love talking about what they watch.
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
    </main>
  );
}
