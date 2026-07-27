import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pt-48 pb-32 text-center">
      <div className="container-content">
        <p className="text-sm uppercase tracking-[0.2em] text-muted mb-4">
          404
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight">
          Page not found
        </h1>
        <p className="mt-4 text-muted">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-paper text-sm font-medium hover:bg-accent transition-colors"
        >
          Back home
        </Link>
      </div>
    </section>
  );
}
