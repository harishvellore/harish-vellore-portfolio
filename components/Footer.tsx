import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-paper">
      <div className="container-content py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-muted">
          © {year} {site.name}. Built with Next.js, TypeScript, Framer Motion &amp; GSAP.
        </p>

        <div className="flex items-center gap-6 text-sm text-muted">
          <a
            href={site.social.behance}
            target="_blank"
            rel="noreferrer"
            className="hover:text-ink transition-colors"
          >
            Behance
          </a>
          <a
            href={site.social.vimeo}
            target="_blank"
            rel="noreferrer"
            className="hover:text-ink transition-colors"
          >
            Vimeo
          </a>
          <a
            href={site.social.resume}
            target="_blank"
            rel="noreferrer"
            className="hover:text-ink transition-colors"
          >
            Resume
          </a>
          <Link href="/#work" className="hover:text-ink transition-colors">
            ↑ Back to top
          </Link>
        </div>
      </div>
    </footer>
  );
}
