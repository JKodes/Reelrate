import Link from "next/link";

type MovieCardProps = {
  title: string;
  year: number;
  posterUrl?: string;
  rating: number;
  reviewerCount: number;
  featuredOpinion: string;
  href: string;
};

export default function MovieCard({
  title,
  year,
  posterUrl,
  rating,
  reviewerCount,
  featuredOpinion,
  href,
}: MovieCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)]">
      <Link href={href} className="block">
        <div
          role="img"
          aria-label={`${title} movie poster`}
          className="relative aspect-[2/3] overflow-hidden bg-[var(--surface-hover)]"
          style={
            posterUrl
              ? {
                  backgroundImage: `url("${posterUrl}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : undefined
          }
        >
          {!posterUrl && (
            <div className="flex h-full items-center justify-center p-6 text-center">
              <span className="text-lg font-bold text-[var(--foreground)]/40">
                {title}
              </span>
            </div>
          )}
        </div>

        <div className="space-y-3 p-4">
          <div>
            <h2 className="font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)]">
              {title}
            </h2>
            <p className="text-sm text-[var(--foreground)]/50">{year}</p>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-semibold text-[var(--accent)]">
              ★ {rating.toFixed(1)}
            </span>
            <span className="text-xs text-[var(--foreground)]/50">
              {reviewerCount.toLocaleString()} reviewers
            </span>
          </div>

          <blockquote className="border-l-2 border-[var(--accent)] pl-3 text-sm leading-6 text-[var(--foreground)]/70">
            "{featuredOpinion}"
          </blockquote>
        </div>
      </Link>
    </article>
  );
}
